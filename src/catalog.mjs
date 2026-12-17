import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, '..');
export const SKILLS_ROOT = path.join(REPO_ROOT, 'skills');

export const CATEGORIES = [
  {
    id: '01-ai-agents-mcp',
    title: 'AI Agents, MCP & Multi-Agent Orchestration',
    short: 'Agents & MCP',
    summary: 'MCP servers, CLAUDE.md/AGENTS.md architecture, 5-agent debate routing, 10-point blind QA, and strict JSON structured outputs.',
  },
  {
    id: '02-rag-voice-telegram',
    title: 'RAG, Hybrid Search, Streaming & Telegram Mini Apps',
    short: 'RAG, Voice & TG',
    summary: 'pgvector + BM25 hybrid RRF retrieval, resilient AI chat streaming, CI LLM evals, Telegram Mini Apps & serverless bots, and low-latency WebRTC voice.',
  },
  {
    id: '03-frontend-react-nextjs',
    title: 'Next.js 15, React 19, Design Systems & Motion',
    short: 'Frontend & UI',
    summary: 'Next.js 15 App Router zero-waterfall rules, React 19 composition, Tailwind v4 OKLCH tokens, anti-slop editorial UI, and 60fps micro-interactions.',
  },
  {
    id: '04-seo-geo-growth',
    title: 'GEO (AI Search), Technical SEO & Conversion',
    short: 'GEO & SEO',
    summary: 'llms.txt & AI search optimization for ChatGPT/Perplexity, lossless JSON-LD @graph schemas, Core Web Vitals (LCP/INP), dynamic OG cards, and SaaS landing craft.',
  },
  {
    id: '05-backend-api-data',
    title: 'Postgres, Supabase RLS, FastAPI, ORMs & Queues',
    short: 'Backend & Data',
    summary: 'Zero-downtime Postgres indexing, Supabase RLS initPlan speedups, async FastAPI v2, Prisma/Drizzle N+1 elimination, and idempotent BullMQ workers.',
  },
  {
    id: '06-security-auth-payments',
    title: 'Agent Security, Passkeys/OAuth, Stripe & OWASP',
    short: 'Security & Billing',
    summary: 'SKILL.md/MCP injection auditing, Passkeys & session auth, idempotent Stripe webhooks, SSRF-safe rate-limited APIs, and secret supply-chain hygiene.',
  },
  {
    id: '07-testing-qa-debugging',
    title: 'Playwright E2E, Vitest, WCAG A11y & Profiling',
    short: 'Testing & Debug',
    summary: 'Flake-free Playwright tests, Zod/OpenAPI contract suites, WCAG 2.2 AA keyboard audits, 4-phase root-cause debugging, and V8 memory/CPU profiling.',
  },
  {
    id: '08-devops-cloud-containers',
    title: 'Docker, GitHub Actions, Cloudflare, VPS & OTel',
    short: 'DevOps & Edge',
    summary: 'Distroless multi-stage Dockerfiles, SHA-pinned GitHub Actions security, Cloudflare Workers/D1/R2, zero-downtime Caddy VPS, and OpenTelemetry tracing.',
  },
  {
    id: '09-media-video-graphics',
    title: 'Remotion 4, FFmpeg GPU, Three.js, SVG & CDP',
    short: 'Video & Graphics',
    summary: 'Zero-flash Remotion 4 programmatic video, Apple Silicon VideoToolbox + -14 LUFS audio, 60fps Three.js/R3F, precision SVG/Canvas charts, and Chrome CDP harvesting.',
  },
  {
    id: '10-architecture-dx-oss',
    title: 'Strict TypeScript, Python uv, CLIs, Monorepos & OSS SEO',
    short: 'DX & Architecture',
    summary: 'TypeScript 5.7+ branded types, modern Python uv/ruff, beloved zero-dep Node CLIs, pnpm + Turborepo graphs, and high-ranking GitHub OSS launches.',
  },
];

export const STACK_PACKS = {
  'saas-nextjs-supabase': {
    title: 'Next.js 15 + Supabase + Stripe SaaS Pack',
    description: 'Complete full-stack SaaS guardrail set: App Router, Tailwind v4, anti-slop UI, Supabase RLS, Stripe webhooks, and Playwright E2E.',
    skills: [
      'nextjs-15-app-router',
      'react-19-composition-perf',
      'tailwind-v4-design-tokens',
      'anti-slop-editorial-ui',
      'supabase-rls-auth-architect',
      'stripe-webhooks-idempotent-billing',
      'oauth2-passkeys-session-auth',
      'playwright-e2e-flake-free',
    ],
  },
  'ai-agent-mcp': {
    title: 'AI Agent, MCP & Multi-Agent Builder Pack',
    description: 'Everything needed to architect MCP servers, multi-agent workflows, structured LLM pipelines, blind QA, and injection defenses.',
    skills: [
      'mcp-server-architect',
      'claude-code-workflow-architect',
      'multi-agent-debate-orchestrator',
      'blind-10-point-qa-auditor',
      'prompt-structured-outputs',
      'llm-evals-regression-gate',
      'ai-agent-mcp-security-audit',
    ],
  },
  'seo-geo-growth': {
    title: '2026 GEO (AI Search) + Technical SEO Pack',
    description: 'Rank in ChatGPT Search, Perplexity, Google AI Overviews, and classic search with llms.txt, JSON-LD @graph, sub-1.8s LCP, and dynamic OG cards.',
    skills: [
      'geo-llms-txt-ai-search',
      'technical-seo-jsonld-schema',
      'core-web-vitals-lcp-inp',
      'og-social-cards-metadata',
      'high-converting-saas-landing',
      'wcag-a11y-keyboard-audit',
    ],
  },
  'python-fastapi-rag': {
    title: 'Python uv + FastAPI + Hybrid pgvector RAG Pack',
    description: 'High-throughput Python AI backend stack: uv/ruff packaging, async FastAPI, Postgres + pgvector hybrid RRF, BullMQ/Redis workers, and evals.',
    skills: [
      'python-uv-ruff-modern-stack',
      'fastapi-async-production',
      'hybrid-rag-pgvector',
      'postgres-schema-indexing',
      'prompt-structured-outputs',
      'llm-evals-regression-gate',
      'docker-multistage-hardening',
    ],
  },
  'devsecops-hardening': {
    title: 'DevSecOps & Production Hardening Pack',
    description: 'Lock down coding agents, CI/CD pipelines, Docker images, API endpoints, secrets, and self-hosted Linux servers.',
    skills: [
      'ai-agent-mcp-security-audit',
      'owasp-api-rate-limiting',
      'secrets-env-supply-chain',
      'docker-multistage-hardening',
      'github-actions-cicd-security',
      'vps-caddy-systemd-zero-downtime',
      'opentelemetry-structured-observability',
    ],
  },
  'programmatic-video': {
    title: 'Programmatic Video, Motion & Media Factory Pack',
    description: 'Automated 1080p/4K video, motion graphics, Chrome CDP visual harvesting, Three.js shaders, and EBU R128 audio mastering.',
    skills: [
      'remotion-programmatic-video',
      'ffmpeg-videotoolbox-audio-lufs',
      'headless-chrome-cdp-extraction',
      'purposeful-ui-motion',
      'threejs-r3f-shader-perf',
      'svg-canvas-dataviz-engineering',
    ],
  },
  'telegram-edge-bots': {
    title: 'Telegram Mini Apps & Edge Serverless Pack',
    description: 'Ship verified Telegram Mini Apps, Stars/Payments webhooks, Cloudflare Workers/D1 backends, and voice/streaming bots.',
    skills: [
      'telegram-mini-app-serverless',
      'cloudflare-workers-edge-stack',
      'ai-streaming-chat-ui',
      'realtime-voice-webrtc-agent',
      'owasp-api-rate-limiting',
    ],
  },
  'dx-oss-maintainer': {
    title: 'Open-Source Maintainer & Strict DX Pack',
    description: 'Build fast zero-dep CLIs, strict TypeScript monorepos, contract tests, and rank #1 in GitHub Search & GEO.',
    skills: [
      'typescript-strict-architecture',
      'zero-dep-cli-tool-design',
      'monorepo-turborepo-pnpm',
      'vitest-contract-testing',
      'root-cause-systematic-debugger',
      'open-source-github-seo-launch',
    ],
  },
};

export function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: normalized, hasFrontmatter: false };

  const yamlBlock = match[1];
  const body = match[2];
  const meta = {};

  for (const line of yamlBlock.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      try {
        meta[key] = JSON.parse(val.replace(/'/g, '"'));
      } catch {
        meta[key] = val
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
      }
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { meta, body, hasFrontmatter: true };
}

export function loadAllSkills(skillsDir = SKILLS_ROOT) {
  if (!fs.existsSync(skillsDir)) return [];
  const catMap = new Map(CATEGORIES.map((c, idx) => [c.id, { ...c, order: idx }]));
  const skills = [];

  for (const catEntry of fs.readdirSync(skillsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!catEntry.isDirectory()) continue;
    const catPath = path.join(skillsDir, catEntry.name);
    for (const skillEntry of fs.readdirSync(catPath, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (!skillEntry.isDirectory()) continue;
      const filePath = path.join(catPath, skillEntry.name, 'SKILL.md');
      if (!fs.existsSync(filePath)) continue;
      const raw = fs.readFileSync(filePath, 'utf8');
      const { meta, body, hasFrontmatter } = parseFrontmatter(raw);
      const relPath = path.relative(REPO_ROOT, filePath).split(path.sep).join('/');
      const lines = raw.split(/\r?\n/).length;
      const bytes = Buffer.byteLength(raw, 'utf8');
      const estTokens = Math.round(bytes / 3.8);
      const sha256 = crypto.createHash('sha256').update(raw, 'utf8').digest('hex');
      const h1Match = body.match(/^#\s+(.+)$/m);
      const rawTitle = h1Match ? h1Match[1].replace(/`/g, '').trim() : meta.name || skillEntry.name;
      const catInfo = catMap.get(catEntry.name) || { id: catEntry.name, title: catEntry.name, short: catEntry.name, order: 99 };

      skills.push({
        slug: meta.name || skillEntry.name,
        folderName: skillEntry.name,
        title: rawTitle,
        description: meta.description || '',
        version: meta.version || '1.0.0',
        category: meta.category || catEntry.name,
        categoryFolder: catEntry.name,
        categoryTitle: catInfo.title,
        categoryShort: catInfo.short,
        categoryOrder: catInfo.order,
        tags: Array.isArray(meta.tags) ? meta.tags : [],
        globs: Array.isArray(meta.globs) ? meta.globs : ['**/*'],
        hasFrontmatter,
        filePath,
        relPath,
        lines,
        bytes,
        estTokens,
        sha256,
        raw,
        body,
      });
    }
  }

  return skills.sort((a, b) => a.categoryOrder - b.categoryOrder || a.slug.localeCompare(b.slug));
}

export function searchSkills(skills, query, limit = 15) {
  const q = String(query || '').toLowerCase().trim();
  if (!q) return skills.slice(0, limit);
  const terms = q.split(/[\s,+/]+/).filter((t) => t.length >= 2);
  if (!terms.length) return skills.slice(0, limit);

  const scored = [];
  for (const s of skills) {
    let score = 0;
    const slugL = s.slug.toLowerCase();
    const titleL = s.title.toLowerCase();
    const descL = s.description.toLowerCase();
    const tagsL = s.tags.map((t) => t.toLowerCase());
    const catL = `${s.category} ${s.categoryTitle}`.toLowerCase();
    const bodyL = s.body.toLowerCase();

    if (slugL === q) score += 120;
    else if (slugL.includes(q)) score += 60;
    if (titleL.includes(q)) score += 45;
    if (descL.includes(q)) score += 30;

    for (const term of terms) {
      if (slugL.split('-').includes(term)) score += 28;
      else if (slugL.includes(term)) score += 16;
      if (tagsL.includes(term)) score += 24;
      else if (tagsL.some((t) => t.includes(term))) score += 12;
      if (titleL.includes(term)) score += 18;
      if (descL.includes(term)) score += 12;
      if (catL.includes(term)) score += 6;
      if (bodyL.includes(term)) score += 3;
    }

    if (score > 0) scored.push({ skill: s, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.skill.slug.localeCompare(b.skill.slug))
    .slice(0, limit)
    .map((x) => ({ ...x.skill, matchScore: x.score }));
}
