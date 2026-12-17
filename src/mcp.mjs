import { CATEGORIES, STACK_PACKS, loadAllSkills, searchSkills } from './catalog.mjs';
import { recommendSkillsForProject } from './recommender.mjs';

const SERVER_INFO = {
  name: '@makpromak/agent-skills',
  version: '1.0.0',
};

const TOOLS = [
  {
    name: 'search_skills',
    description:
      'Search 50 senior-grade production engineering skills (Next.js 15, Supabase RLS, GEO/llms.txt, MCP, FastAPI, Postgres, Stripe, Docker, Remotion, Playwright, Security) by keyword, stack, or bug symptom.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query (e.g. "supabase rls", "llms.txt", "stripe webhook", "nextjs waterfall")' },
        category: { type: 'string', description: 'Optional category ID filter (e.g. "04-seo-geo-growth")' },
        limit: { type: 'number', description: 'Max skills to return (default 8, max 25)' },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_skill',
    description: 'Fetch the complete SKILL.md production blueprint, anti-patterns, code templates, and verification gate for a specific skill slug.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Exact skill slug (e.g. "geo-llms-txt-ai-search" or "supabase-rls-auth-architect")' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'recommend_project_skills',
    description: 'Inspect a local project directory (package.json, pyproject.toml, Dockerfile, supabase/, etc.) and recommend the highest-impact skills.',
    inputSchema: {
      type: 'object',
      properties: {
        cwd: { type: 'string', description: 'Absolute path to project directory (defaults to current working directory)' },
      },
    },
  },
  {
    name: 'list_skill_packs',
    description: 'List all 8 curated stack packs and all 10 skill categories in the 50-skill registry.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

export function handleMcpRequest(msg, skills = loadAllSkills()) {
  if (!msg || typeof msg !== 'object') return null;
  const { id, method, params = {} } = msg;

  if (method === 'notifications/initialized' || id === undefined) {
    return null;
  }

  const ok = (result) => ({ jsonrpc: '2.0', id, result });
  const err = (code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });

  if (method === 'initialize') {
    return ok({
      protocolVersion: params.protocolVersion || '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
    });
  }

  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });

  if (method === 'tools/call') {
    const toolName = params.name;
    const args = params.arguments || {};

    if (toolName === 'search_skills') {
      const pool = args.category ? skills.filter((s) => s.category === args.category) : skills;
      const limit = Math.max(1, Math.min(25, Number(args.limit) || 8));
      const hits = searchSkills(pool, args.query || '', limit).map((h) => ({
        slug: h.slug,
        title: h.title,
        category: h.category,
        description: h.description,
        tags: h.tags,
        estTokens: h.estTokens,
        score: h.matchScore,
      }));
      return ok({
        content: [{ type: 'text', text: JSON.stringify({ count: hits.length, results: hits }, null, 2) }],
      });
    }

    if (toolName === 'get_skill') {
      const found = skills.find((s) => s.slug === args.slug);
      if (!found) {
        return ok({
          isError: true,
          content: [{ type: 'text', text: `Skill "${args.slug}" not found. Call search_skills first.` }],
        });
      }
      return ok({
        content: [{ type: 'text', text: found.raw }],
      });
    }

    if (toolName === 'recommend_project_skills') {
      const rec = recommendSkillsForProject(args.cwd || process.cwd(), skills, 12);
      return ok({
        content: [{ type: 'text', text: JSON.stringify(rec, null, 2) }],
      });
    }

    if (toolName === 'list_skill_packs') {
      return ok({
        content: [
          {
            type: 'text',
            text: JSON.stringify({ totalSkills: skills.length, categories: CATEGORIES, packs: STACK_PACKS }, null, 2),
          },
        ],
      });
    }

    return err(-32601, `Unknown tool: ${toolName}`);
  }

  return err(-32601, `Method not found: ${method}`);
}

export function startMcpStdioServer() {
  const skills = loadAllSkills();
  let buffer = Buffer.alloc(0);
  let framingMode = null; // 'header' | 'line'

  const send = (payload) => {
    if (!payload) return;
    const json = JSON.stringify(payload);
    if (framingMode === 'header') {
      const byteLen = Buffer.byteLength(json, 'utf8');
      process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      process.stdout.write(`${json}\n`);
    }
  };

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);

    while (buffer.length > 0) {
      const str = buffer.toString('utf8');
      if (framingMode === 'header' || (!framingMode && /^Content-Length:/i.test(str.trimStart()))) {
        framingMode = 'header';
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) break;
        const headerText = buffer.subarray(0, headerEnd).toString('utf8');
        const m = headerText.match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buffer = Buffer.alloc(0);
          break;
        }
        const len = Number(m[1]);
        const bodyStart = headerEnd + 4;
        if (buffer.length < bodyStart + len) break;
        const bodyJson = buffer.subarray(bodyStart, bodyStart + len).toString('utf8');
        buffer = buffer.subarray(bodyStart + len);
        try {
          send(handleMcpRequest(JSON.parse(bodyJson), skills));
        } catch {
          // ignore malformed packet
        }
      } else {
        framingMode = 'line';
        const nl = buffer.indexOf('\n');
        if (nl === -1) break;
        const line = buffer.subarray(0, nl).toString('utf8').trim();
        buffer = buffer.subarray(nl + 1);
        if (!line) continue;
        try {
          send(handleMcpRequest(JSON.parse(line), skills));
        } catch {
          // ignore malformed line
        }
      }
    }
  });
}
