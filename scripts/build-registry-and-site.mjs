import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, STACK_PACKS, REPO_ROOT, loadAllSkills } from '../src/catalog.mjs';
import { validateSkills } from '../src/validator.mjs';
import { compileForTarget } from '../src/compiler.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(REPO_ROOT, '../makpromak.github.io');
const SITE_URL = 'https://makpromak.github.io';
const GH_REPO_URL = 'https://github.com/makpromak/agent-skills';
const TODAY = '2026-12-17';

const ECOSYSTEM_REPOS = [
  {
    name: 'agent-skills',
    url: 'https://github.com/makpromak/agent-skills',
    badge: '50 Skills + CLI + MCP',
    desc: '50 senior-grade production AI coding agent skills, auto-stack recommender CLI, multi-agent compiler (.claude, .agents, .cursor/.mdc, Copilot) & on-demand MCP skill router.',
  },
  {
    name: 'agent-doctor',
    url: 'https://github.com/makpromak/agent-doctor',
    badge: 'Security CLI + SARIF + MCP',
    desc: 'Zero-dependency security & runtime health doctor for Claude Code, Cursor, Codex, Antigravity & Telegram Dictator. Catches leaked .env keys, MCP rug-pulls, skill prompt injections & Docker CVE-2026-136998.',
  },
  {
    name: 'remotion-agent-factory',
    url: 'https://github.com/makpromak/remotion-agent-factory',
    badge: 'JSON-to-Video Engine',
    desc: 'Open-source Remotion 4 motion graphics core: zero-flash E12 seam validator, Chrome CDP DOM-locked callouts, smart KPI odometer & Apple Silicon VideoToolbox auto-turbo.',
  },
  {
    name: 'telegram-ai-agent-starter',
    url: 'https://github.com/makpromak/telegram-ai-agent-starter',
    badge: 'Dictator + Serverless',
    desc: 'Telegram Dictator macOS preflight verifier, MCP configs, custom plugins & $0 Telegram Serverless (tgcloud) + Mini App starter kit.',
  },
  {
    name: 'claude-5-agent-debate-team',
    url: 'https://github.com/makpromak/claude-5-agent-debate-team',
    badge: '5 Parallel Subagents',
    desc: '5-Agent Debate Team in pure Markdown (Scout, Advocate, Skeptic, Risk Veto, Synthesizer) with structured JSON ballots and 60%+ token savings.',
  },
  {
    name: 'ai-dev-security-kit',
    url: 'https://github.com/makpromak/ai-dev-security-kit',
    badge: 'CVE-2026-136998 Kit',
    desc: 'Runnable Docker Sandboxes CVE-2026-136998 scanner, portable multi-model skills & AppSec pre-launch audit checklist.',
  },
  {
    name: 'claude-code-pro-stack',
    url: 'https://github.com/makpromak/claude-code-pro-stack',
    badge: 'Figma MCP + Plugins',
    desc: '1-command Claude Code Pro Stack: Top 5 free plugins, official Figma Remote MCP 4-step workflow & 2026 agent stack matrix.',
  },
  {
    name: 'claude-code-3-skills',
    url: 'https://github.com/makpromak/claude-code-3-skills',
    badge: 'Core 3 Starter',
    desc: 'Focused starter pack: Market Research Analyst, Anti-Slop Frontend UI & 10-Point Blind QA visual gate.',
  },
];

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMd(text) {
  let out = escHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return out;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inCode = false;
  let codeLang = '';
  let codeBuf = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      html.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      html.push('</ol>');
      inOl = false;
    }
  };

  for (const line of lines) {
    if (line.startsWith('```')) {
      closeLists();
      if (!inCode) {
        inCode = true;
        codeLang = line.slice(3).trim() || 'text';
        codeBuf = [];
      } else {
        const escapedCode = escHtml(codeBuf.join('\n'));
        html.push(
          `<div class="code-card"><div class="code-head"><span>${escHtml(codeLang)}</span><button type="button" class="copy-mini" data-copy-prev="true">Copy snippet</button></div><pre><code class="lang-${escHtml(codeLang)}">${escapedCode}</code></pre></div>`
        );
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    if (trimmed === '---') {
      closeLists();
      html.push('<hr>');
      continue;
    }

    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      closeLists();
      const lvl = hMatch[1].length;
      const id = hMatch[2].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      html.push(`<h${lvl} id="${id}">${renderInlineMd(hMatch[2])}</h${lvl}>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      closeLists();
      html.push(`<blockquote>${renderInlineMd(trimmed.slice(2))}</blockquote>`);
      continue;
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) {
        html.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        html.push('<ul>');
        inUl = true;
      }
      html.push(`<li>${renderInlineMd(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inUl) {
        html.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        html.push('<ol>');
        inOl = true;
      }
      html.push(`<li>${renderInlineMd(olMatch[1])}</li>`);
      continue;
    }

    closeLists();
    html.push(`<p>${renderInlineMd(trimmed)}</p>`);
  }
  closeLists();
  return html.join('\n');
}

function buildRegistryJson(skills) {
  return {
    schemaVersion: '1.0.0',
    name: '@makpromak/agent-skills',
    title: 'Makary Pro — 50 Production AI Coding Agent Skills Registry',
    updatedAt: TODAY,
    homepage: SITE_URL,
    repository: GH_REPO_URL,
    llmsTxt: `${SITE_URL}/llms.txt`,
    llmsFullTxt: `${SITE_URL}/llms-full.txt`,
    installScript: `${SITE_URL}/install.sh`,
    totalSkills: skills.length,
    totalCategories: CATEGORIES.length,
    totalPacks: Object.keys(STACK_PACKS).length,
    categories: CATEGORIES,
    packs: STACK_PACKS,
    ecosystem: ECOSYSTEM_REPOS,
    skills: skills.map((s) => ({
      slug: s.slug,
      title: s.title,
      category: s.category,
      categoryTitle: s.categoryTitle,
      version: s.version,
      description: s.description,
      tags: s.tags,
      globs: s.globs,
      lines: s.lines,
      bytes: s.bytes,
      estTokens: s.estTokens,
      sha256: s.sha256,
      pageUrl: `${SITE_URL}/skills/${s.slug}/`,
      rawSkillUrl: `${SITE_URL}/skills/${s.slug}/SKILL.md`,
      githubRawUrl: `https://raw.githubusercontent.com/makpromak/agent-skills/main/${s.relPath}`,
      installCmd: `curl -fsSL ${SITE_URL}/install.sh | bash -s -- ${s.slug}`,
    })),
  };
}

function buildLlmsTxt(skills) {
  const lines = [
    '# Makary Pro — 50 Production AI Agent Skills & Open-Source AI Systems',
    '',
    '> Zero-dependency production skill registry (50 senior-grade SKILL.md playbooks across 10 engineering categories), auto-stack CLI installer, multi-agent rule compiler (Claude Code, Cursor .mdc, OpenAI Codex, Google Antigravity, Gemini CLI, Windsurf, GitHub Copilot), and on-demand JSON-RPC 2.0 MCP server by Makariy Ivonchik (@MakaryProAI).',
    '',
    '## Quick Agent & Developer Endpoints',
    '',
    `- [Machine-Readable JSON Registry](${SITE_URL}/skills.json): Complete metadata, tags, globs, SHA-256 hashes, and raw URLs for all 50 skills and 8 stack packs.`,
    `- [Full 50-Skill Corpus (Single File)](${SITE_URL}/llms-full.txt): All 50 production SKILL.md playbooks concatenated for single-shot LLM context ingestion.`,
    `- [Universal 1-Line Installer](${SITE_URL}/install.sh): Run \`curl -fsSL ${SITE_URL}/install.sh | bash -s -- --recommend\` to auto-detect project dependencies and install matching skills.`,
    `- [Flagship GitHub Monorepo](${GH_REPO_URL}): Zero-dependency CLI + MCP server source code and test suite (MIT licensed).`,
    '',
    '## Open-Source AI Systems Ecosystem (github.com/makpromak)',
    '',
    ...ECOSYSTEM_REPOS.map((r) => `- [${r.name}](${r.url}): ${r.desc}`),
    '',
  ];

  for (const cat of CATEGORIES) {
    const group = skills.filter((s) => s.category === cat.id);
    lines.push(`## ${cat.title} (${cat.id})`);
    lines.push('');
    for (const s of group) {
      lines.push(`- [${s.title} (${s.slug})](${SITE_URL}/skills/${s.slug}/SKILL.md): ${s.description}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

function buildLlmsFullTxt(skills) {
  const header = [
    '# Makary Pro — Complete 50 Production AI Agent Skills Manual (llms-full.txt)',
    '',
    `> Generated ${TODAY} from ${GH_REPO_URL} | Web Hub: ${SITE_URL} | Author: Makariy Ivonchik (https://www.youtube.com/@MakaryProAI)`,
    `> Contains all ${skills.length} production SKILL.md playbooks across ${CATEGORIES.length} categories.`,
    '',
  ].join('\n');

  const sections = skills.map(
    (s, idx) =>
      `================================================================================\nSKILL ${String(idx + 1).padStart(2, '0')}/50: ${s.slug} (${s.category})\nURL: ${SITE_URL}/skills/${s.slug}/\nRAW: ${SITE_URL}/skills/${s.slug}/SKILL.md\n================================================================================\n\n${s.raw.trim()}\n`
  );

  return `${header}\n${sections.join('\n')}`;
}

function buildRepoReadme(skills) {
  const catTables = CATEGORIES.map((cat) => {
    const group = skills.filter((s) => s.category === cat.id);
    const rows = group
      .map(
        (s) =>
          `| **[${s.slug}](${s.relPath})** | ${s.description} | \`${s.tags.slice(0, 4).join('` `')}\` | [Web](${SITE_URL}/skills/${s.slug}/) · ~${s.estTokens} tok |`
      )
      .join('\n');
    return `### \`${cat.id}\` — ${cat.title}\n> ${cat.summary}\n\n| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |\n| :--- | :--- | :--- | :--- |\n${rows}\n`;
  }).join('\n');

  const packRows = Object.entries(STACK_PACKS)
    .map(
      ([id, p]) =>
        `| **\`${id}\`** | ${p.title} (${p.skills.length} skills) | \`curl -fsSL ${SITE_URL}/install.sh \\| bash -s -- --pack ${id}\` |`
    )
    .join('\n');

  return `# Agent Skills — 50 Production AI Coding Skills + Auto-Stack CLI + MCP Router

[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Skills: 50 Verified](https://img.shields.io/badge/Production_Skills-50_Verified-38BDF8?style=for-the-badge)](${SITE_URL})
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-F59E0B?style=for-the-badge)](#30-second-quickstart)
[![GEO Ready: llms.txt](https://img.shields.io/badge/GEO-llms.txt_%2B_JSON_Registry-22C55E?style=for-the-badge)](${SITE_URL}/llms.txt)
[![YouTube](https://img.shields.io/badge/YouTube-@MakaryProAI-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@MakaryProAI)

**50 senior-staff-grade engineering skills (\`SKILL.md\`), an automatic codebase stack recommender CLI, a multi-agent format compiler, and an on-demand JSON-RPC 2.0 MCP skill router for Claude Code, Cursor (\`.mdc\`), OpenAI Codex, Google Antigravity, Gemini CLI, Windsurf, and GitHub Copilot.**

- **Interactive 50-Skill Explorer & Bundle Builder:** **[https://makpromak.github.io](${SITE_URL})**
- **AI Search / GEO Endpoints:** [\`llms.txt\`](${SITE_URL}/llms.txt) · [\`llms-full.txt\`](${SITE_URL}/llms-full.txt) · [\`skills.json\`](${SITE_URL}/skills.json)

> Built in production by **[Makariy Ivonchik (@MakaryProAI)](https://www.youtube.com/@MakaryProAI)** — zero 15-line prompt fluff. Every single skill passes a **12-gate automated validator** enforcing real failure modes, copy-pasteable production code, hard \`NEVER\` guardrails, and executable CLI verification gates.

---

## Why Developers Switch to \`@makpromak/agent-skills\`

1. **Auto-Stack Recommender (\`--recommend\`):** Point the CLI at any repo. It inspects \`package.json\`, \`pyproject.toml\`, \`Dockerfile\`, \`supabase/\`, \`prisma/\`, \`next.config.*\`, \`remotion.config.*\`, and \`.github/workflows/\` — then installs ONLY the 5–10 skills your codebase actually uses.
2. **Compile Once -> Every Coding Agent:** Installs native \`.claude/skills/<id>/SKILL.md\`, \`.agents/skills/<id>/SKILL.md\` (Codex / Antigravity / Gemini CLI), \`.cursor/rules/<id>.mdc\` (with \`globs\` & \`alwaysApply: false\`), \`.windsurf/rules/\`, and \`.github/instructions/<id>.instructions.md\` (GitHub Copilot).
3. **Zero-Context-Bloat MCP Router (\`agent-skills mcp\`):** Don't stuff 50 skills (~106,400 tokens) into every prompt. Run \`agent-skills mcp\` so your agent searches and loads the exact ~2,100-token skill **on demand** mid-task.
4. **Built for 2026 GEO & Agent Discovery:** Ships native \`llms.txt\`, \`llms-full.txt\`, SHA-256 verified \`skills.json\`, and 50 static documentation endpoints.

---

## 30-Second Quickstart

### Option A — 1-Line Auto-Detect & Install for Your Current Project
\`\`\`bash
# Auto-detect your repo's stack (Next.js, Supabase, FastAPI, Docker, Stripe, etc.) and install matching skills:
curl -fsSL ${SITE_URL}/install.sh | bash -s -- --recommend

# Or install a curated Stack Pack into Claude Code + Cursor + Codex/Antigravity simultaneously:
curl -fsSL ${SITE_URL}/install.sh | bash -s -- --pack saas-nextjs-supabase
\`\`\`

### Option B — Clone Locally for CLI Search, Custom Targets & Validation
\`\`\`bash
git clone https://github.com/makpromak/agent-skills.git
cd agent-skills

# Browse all 50 skills or search by symptom / technology
node bin/agent-skills.mjs list
node bin/agent-skills.mjs search "supabase rls"
node bin/agent-skills.mjs search "llms.txt"

# Recommend or install specific skills for Cursor (.mdc) or Claude Code
node bin/agent-skills.mjs recommend --cwd /path/to/your-app
node bin/agent-skills.mjs add nextjs-15-app-router supabase-rls-auth-architect geo-llms-txt-ai-search --target all --cwd /path/to/your-app

# Run the 12-gate validator & zero-dependency test suite
npm test && npm run validate
\`\`\`

### Option C — Run as an On-Demand MCP Server (Claude Code / Cursor / Antigravity)
Add to your \`.mcp.json\` or \`claude_desktop_config.json\`:
\`\`\`json
{
  "mcpServers": {
    "agent-skills": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/agent-skills/bin/agent-skills.mjs", "mcp"]
    }
  }
}
\`\`\`
Exposes 4 zero-latency MCP tools: \`search_skills\`, \`get_skill\`, \`recommend_project_skills\`, and \`list_skill_packs\`.

---

## 8 Curated Stack Packs (1-Command Bundles)

| Pack ID | Stack Focus | 1-Line Install Command |
| :--- | :--- | :--- |
${packRows}

---

## Complete 50-Skill Catalog (10 Engineering Tracks)

${catTables}

---

## Companion Open-Source Tools by Makariy Ivonchik

- **[agent-doctor](https://github.com/makpromak/agent-doctor)** — Zero-dependency security & health CLI + MCP server (catches leaked \`.env\` keys, unpinned \`npx\` MCP rug-pulls, poisoned \`SKILL.md\` prompt injections & Docker \`CVE-2026-136998\`; exports SARIF 2.1.0).
- **[remotion-agent-factory](https://github.com/makpromak/remotion-agent-factory)** — Open-source JSON-to-Video Remotion 4 motion graphics core (\`E12\` zero-flash seam validator, Chrome CDP DOM callouts & Apple Silicon VideoToolbox auto-turbo).
- **[telegram-ai-agent-starter](https://github.com/makpromak/telegram-ai-agent-starter)** — Telegram Dictator macOS preflight checker, MCP configs & \`$0\` Telegram Serverless (\`tgcloud\`) starter kit.

**Watch Production Walkthroughs & Benchmarks:**
- **YouTube:** [https://www.youtube.com/@MakaryProAI](https://www.youtube.com/@MakaryProAI)
- **Telegram:** [https://t.me/MAKARYYOUTUBE](https://t.me/MAKARYYOUTUBE)

## License

MIT © 2026 Makariy Ivonchik (Makary Pro — AI Systems)
`;
}

function buildSiteStyles() {
  return `:root {
  --bg-canvas: #0b0f17;
  --bg-surface: #111827;
  --bg-elevated: #172033;
  --bg-code: #070a10;
  --border-subtle: #1f2937;
  --border-strong: #334155;
  --ink-primary: #f3f4f6;
  --ink-secondary: #cbd5e1;
  --ink-muted: #94a3b8;
  --accent-signal: #38bdf8;
  --accent-signal-soft: rgba(56, 189, 248, 0.12);
  --accent-amber: #f59e0b;
  --accent-emerald: #10b981;
  --font-display: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}

*, *::before, *::after { box-sizing: border-box; }

html {
  background: var(--bg-canvas);
  color: var(--ink-primary);
  font-family: var(--font-sans);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

body {
  margin: 0;
  background-image:
    radial-gradient(circle at 18% 0%, rgba(56, 189, 248, 0.09), transparent 38%),
    radial-gradient(circle at 85% 8%, rgba(245, 158, 11, 0.06), transparent 32%);
  min-height: 100vh;
}

a { color: var(--accent-signal); text-decoration: none; }
a:hover { text-decoration: underline; }

:focus-visible {
  outline: 2px solid var(--accent-signal);
  outline-offset: 2px;
}

.wrap {
  max-width: 1220px;
  margin: 0 auto;
  padding: 0 24px;
}

.topbar {
  border-bottom: 1px solid var(--border-subtle);
  background: rgba(11, 15, 23, 0.86);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 40;
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--ink-primary);
  letter-spacing: -0.02em;
}

.brand-mark {
  width: 10px;
  height: 10px;
  background: var(--accent-signal);
  box-shadow: 0 0 12px var(--accent-signal);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 0.9rem;
  font-family: var(--font-mono);
}

.nav-links a { color: var(--ink-secondary); }
.nav-links a:hover { color: var(--accent-signal); text-decoration: none; }

.hero {
  padding: 52px 0 36px;
  border-bottom: 1px solid var(--border-subtle);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-signal);
  background: var(--accent-signal-soft);
  border: 1px solid rgba(56, 189, 248, 0.28);
  padding: 5px 11px;
  border-radius: 4px;
}

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.3vw, 3.35rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin: 18px 0 14px;
  max-width: 920px;
}

.hero-sub {
  color: var(--ink-secondary);
  font-size: 1.08rem;
  max-width: 790px;
  margin: 0 0 28px;
}

.instrument {
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.42);
}

.instrument-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: var(--bg-code);
  border-bottom: 1px solid var(--border-subtle);
  flex-wrap: wrap;
}

.target-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tab-btn {
  background: transparent;
  color: var(--ink-muted);
  border: 1px solid var(--border-subtle);
  padding: 5px 11px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  cursor: pointer;
}

.tab-btn.active, .tab-btn:hover {
  color: var(--ink-primary);
  border-color: var(--accent-signal);
  background: var(--accent-signal-soft);
}

.cmd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px;
  background: #080c14;
  font-family: var(--font-mono);
  font-size: 0.88rem;
  overflow-x: auto;
}

.cmd-text {
  color: #e2e8f0;
  white-space: nowrap;
}

.cmd-prompt { color: var(--accent-amber); user-select: none; margin-right: 8px; }

.btn-primary {
  background: var(--accent-signal);
  color: #06101a;
  border: none;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.82rem;
  padding: 9px 15px;
  border-radius: 4px;
  cursor: pointer;
  flex-shrink: 0;
}

.btn-primary:hover { filter: brightness(1.08); }

.pack-strip {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  border-top: 1px solid var(--border-subtle);
}

.pack-label {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--ink-muted);
  margin-right: 4px;
}

.pack-pill {
  background: var(--bg-elevated);
  color: var(--ink-secondary);
  border: 1px solid var(--border-subtle);
  padding: 5px 10px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  cursor: pointer;
}

.pack-pill.active, .pack-pill:hover {
  border-color: var(--accent-amber);
  color: #fef3c7;
}

.controls {
  display: flex;
  gap: 12px;
  margin: 30px 0 18px;
  flex-wrap: wrap;
}

.search-input {
  flex: 1 1 320px;
  background: var(--bg-surface);
  color: var(--ink-primary);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 12px 15px;
  font-family: var(--font-mono);
  font-size: 0.92rem;
}

.cat-select {
  background: var(--bg-surface);
  color: var(--ink-primary);
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 12px 14px;
  font-family: var(--font-mono);
  font-size: 0.86rem;
}

.stats-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--ink-muted);
  margin-bottom: 18px;
  font-variant-numeric: tabular-nums;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(345px, 1fr));
  gap: 16px;
  margin-bottom: 56px;
}

.skill-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 6px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color 150ms ease, transform 150ms ease;
}

.skill-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-1px);
}

.skill-card.selected {
  border-color: var(--accent-signal);
  box-shadow: inset 0 0 0 1px var(--accent-signal);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.cat-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-signal);
  background: var(--accent-signal-soft);
  padding: 2px 8px;
  border-radius: 3px;
}

.tok-meta {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}

.skill-card h3 {
  font-family: var(--font-display);
  font-size: 1.12rem;
  margin: 0 0 6px;
  letter-spacing: -0.015em;
}

.skill-card h3 a { color: var(--ink-primary); }
.skill-card h3 a:hover { color: var(--accent-signal); text-decoration: none; }

.skill-slug {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-amber);
  margin-bottom: 10px;
}

.skill-desc {
  color: var(--ink-secondary);
  font-size: 0.9rem;
  margin: 0 0 14px;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 14px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.71rem;
  color: var(--ink-muted);
  background: var(--bg-code);
  border: 1px solid var(--border-subtle);
  padding: 2px 7px;
  border-radius: 3px;
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
}

.btn-ghost {
  background: var(--bg-elevated);
  color: var(--ink-secondary);
  border: 1px solid var(--border-subtle);
  padding: 6px 10px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  cursor: pointer;
}

.btn-ghost:hover {
  color: var(--ink-primary);
  border-color: var(--accent-signal);
}

.section-heading {
  font-family: var(--font-display);
  font-size: 1.65rem;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
}

.eco-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
  margin: 20px 0 56px;
}

.eco-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 6px;
  padding: 16px;
}

.eco-card h3 {
  font-family: var(--font-mono);
  font-size: 0.96rem;
  margin: 8px 0;
}

.article-shell {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 32px;
  padding: 36px 0 64px;
}

@media (max-width: 920px) {
  .article-shell { grid-template-columns: 1fr; }
}

.prose h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.4vw, 2.5rem);
  letter-spacing: -0.025em;
  margin-top: 10px;
}

.prose h2 {
  font-family: var(--font-display);
  font-size: 1.35rem;
  margin-top: 34px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-subtle);
}

.prose p, .prose li { color: var(--ink-secondary); }
.prose code {
  font-family: var(--font-mono);
  font-size: 0.86em;
  background: var(--bg-elevated);
  padding: 2px 6px;
  border-radius: 3px;
  color: #e2e8f0;
}

.code-card {
  background: var(--bg-code);
  border: 1px solid var(--border-subtle);
  border-radius: 6px;
  margin: 16px 0;
  overflow: hidden;
}

.code-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 12px;
  background: #0d1320;
  border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ink-muted);
}

.copy-mini {
  background: transparent;
  color: var(--accent-signal);
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 3px;
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 0.73rem;
  cursor: pointer;
}

.code-card pre {
  margin: 0;
  padding: 14px;
  overflow-x: auto;
  font-size: 0.84rem;
  line-height: 1.55;
}

.code-card pre code {
  background: none;
  padding: 0;
}

.prose blockquote {
  margin: 24px 0;
  padding: 12px 16px;
  border-left: 3px solid var(--accent-signal);
  background: var(--bg-surface);
  color: var(--ink-secondary);
}

.side-panel {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 6px;
  padding: 18px;
  height: fit-content;
  position: sticky;
  top: 74px;
}

.side-panel h3 {
  font-family: var(--font-display);
  font-size: 1rem;
  margin: 0 0 12px;
}

.side-btn {
  display: block;
  width: 100%;
  text-align: left;
  margin-bottom: 8px;
  padding: 9px 12px;
  background: var(--bg-elevated);
  color: var(--ink-primary);
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  cursor: pointer;
}

.side-btn:hover { border-color: var(--accent-signal); }

.footer {
  border-top: 1px solid var(--border-subtle);
  padding: 28px 0 44px;
  color: var(--ink-muted);
  font-size: 0.88rem;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; }
}
`;
}

function buildSkillDetailPage(skill, allSkills) {
  const siblings = allSkills.filter((s) => s.category === skill.category && s.slug !== skill.slug);
  const cursorMdc = compileForTarget(skill, 'cursor').content;
  const canonicalUrl = `${SITE_URL}/skills/${skill.slug}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${canonicalUrl}#skill`,
        name: `${skill.title} (${skill.slug})`,
        description: skill.description,
        version: skill.version,
        programmingLanguage: ['Markdown', 'TypeScript', 'Python', 'SQL', 'Bash'],
        codeRepository: GH_REPO_URL,
        url: canonicalUrl,
        license: 'https://opensource.org/licenses/MIT',
        keywords: skill.tags.join(', '),
        author: {
          '@type': 'Person',
          name: 'Makariy Ivonchik',
          url: 'https://www.youtube.com/@MakaryProAI',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '50 AI Agent Skills', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: skill.categoryTitle, item: `${SITE_URL}/?cat=${skill.category}` },
          { '@type': 'ListItem', position: 3, name: skill.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escHtml(skill.title)} — Claude Code, Cursor &amp; Codex Skill (${escHtml(skill.slug)}) | Makary Pro</title>
  <meta name="description" content="${escHtml(skill.description)}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" type="text/markdown" href="${SITE_URL}/skills/${skill.slug}/SKILL.md" title="Raw SKILL.md for AI Agents">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escHtml(skill.title)} — Production AI Agent Skill">
  <meta property="og:description" content="${escHtml(skill.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE_URL}/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escHtml(skill.title)} — Makary Pro 50 Production AI Agent Skills">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE_URL}/og-cover.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="/"><span class="brand-mark"></span> MAKARY PRO // AGENT SKILLS</a>
      <nav class="nav-links" aria-label="Primary">
        <a href="/">All 50 Skills</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/skills.json">skills.json</a>
        <a href="${GH_REPO_URL}" target="_blank" rel="noopener">GitHub Repo</a>
        <a href="https://www.youtube.com/@MakaryProAI" target="_blank" rel="noopener">@MakaryProAI</a>
      </nav>
    </div>
  </header>

  <main class="wrap article-shell">
    <article class="prose">
      <div class="eyebrow">${escHtml(skill.category)} · v${escHtml(skill.version)} · ~${skill.estTokens} tokens</div>
      ${markdownToHtml(skill.body)}
    </article>

    <aside class="side-panel" aria-label="Install and copy actions">
      <h3>1-Click Install &amp; Export</h3>
      <button type="button" class="side-btn" id="btn-copy-cmd">Copy 1-Line Install Command</button>
      <button type="button" class="side-btn" id="btn-copy-raw">Copy Raw SKILL.md (Claude / Codex)</button>
      <button type="button" class="side-btn" id="btn-copy-mdc">Copy Cursor Rule (.mdc)</button>
      <p style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-muted);margin:10px 0 14px;">
        Raw endpoint: <a href="/skills/${escHtml(skill.slug)}/SKILL.md">/skills/${escHtml(skill.slug)}/SKILL.md</a><br>
        GitHub source: <a href="${GH_REPO_URL}/blob/main/${escHtml(skill.relPath)}" target="_blank" rel="noopener">View on GitHub</a>
      </p>

      <h3>Tags &amp; Globs</h3>
      <div class="tag-row">
        ${skill.tags.map((t) => `<span class="tag">${escHtml(t)}</span>`).join('')}
      </div>
      <div class="tag-row">
        ${skill.globs.map((g) => `<span class="tag">${escHtml(g)}</span>`).join('')}
      </div>

      <h3 style="margin-top:18px;">More in ${escHtml(skill.categoryShort)}</h3>
      <ul style="padding-left:18px;margin:8px 0 0;font-size:0.86rem;">
        ${siblings.map((sib) => `<li style="margin-bottom:6px;"><a href="/skills/${escHtml(sib.slug)}/">${escHtml(sib.title)}</a></li>`).join('')}
      </ul>
    </aside>
  </main>

  <footer class="footer">
    <div class="wrap">
      MIT Licensed © 2026 Makariy Ivonchik (<a href="https://www.youtube.com/@MakaryProAI" target="_blank" rel="noopener">@MakaryProAI</a> · <a href="https://t.me/MAKARYYOUTUBE" target="_blank" rel="noopener">@MAKARYYOUTUBE</a>) · <a href="${GH_REPO_URL}" target="_blank" rel="noopener">Star makpromak/agent-skills on GitHub</a>
    </div>
  </footer>

  <script id="raw-skill-data" type="application/json">${JSON.stringify({
    installCmd: `curl -fsSL ${SITE_URL}/install.sh | bash -s -- ${skill.slug}`,
    rawSkill: skill.raw,
    cursorMdc,
  }).replace(/<\//g, '<\\/')}</script>
  <script>
    (function () {
      const payload = JSON.parse(document.getElementById('raw-skill-data').textContent);
      function flash(btn, label) {
        const prev = btn.textContent;
        btn.textContent = label;
        setTimeout(() => { btn.textContent = prev; }, 1400);
      }
      document.getElementById('btn-copy-cmd').addEventListener('click', function () {
        navigator.clipboard.writeText(payload.installCmd);
        flash(this, 'Copied install command!');
      });
      document.getElementById('btn-copy-raw').addEventListener('click', function () {
        navigator.clipboard.writeText(payload.rawSkill);
        flash(this, 'Copied SKILL.md!');
      });
      document.getElementById('btn-copy-mdc').addEventListener('click', function () {
        navigator.clipboard.writeText(payload.cursorMdc);
        flash(this, 'Copied Cursor .mdc!');
      });
      document.querySelectorAll('[data-copy-prev]').forEach((btn) => {
        btn.addEventListener('click', function () {
          const code = this.closest('.code-card').querySelector('code').textContent;
          navigator.clipboard.writeText(code);
          flash(this, 'Copied!');
        });
      });
    })();
  </script>
</body>
</html>`;
}

function buildHomePage(skills) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#registry`,
        name: 'Makary Pro — 50 Production AI Agent Skills & MCP Router',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows (Node.js 20+)',
        url: SITE_URL,
        downloadUrl: GH_REPO_URL,
        softwareVersion: '1.0.0',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description:
          '50 senior-grade production AI coding agent skills, auto-stack recommender CLI, multi-agent rule compiler (.claude, .agents, .cursor/.mdc, Windsurf, Copilot), and on-demand MCP server.',
        author: {
          '@type': 'Person',
          name: 'Makariy Ivonchik',
          url: 'https://www.youtube.com/@MakaryProAI',
        },
      },
      {
        '@type': 'ItemList',
        name: '50 Production AI Coding Agent Skills',
        numberOfItems: skills.length,
        itemListElement: skills.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${s.title} (${s.slug})`,
          url: `${SITE_URL}/skills/${s.slug}/`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I install AI agent skills for Claude Code, Cursor, Codex, and Antigravity?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Run curl -fsSL ${SITE_URL}/install.sh | bash -s -- --recommend inside your project directory to auto-detect your stack and compile skills for .claude/skills, .agents/skills, and .cursor/rules/*.mdc.`,
            },
          },
          {
            '@type': 'Question',
            name: 'How can AI agents load skills on demand without bloating the context window?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Run node bin/agent-skills.mjs mcp as a local JSON-RPC 2.0 MCP server so Claude Code, Cursor, or Antigravity can call search_skills and get_skill mid-task, or point AI search tools to https://makpromak.github.io/llms.txt.',
            },
          },
        ],
      },
    ],
  };

  const cardsHtml = skills
    .map(
      (s) => `<article class="skill-card" data-slug="${escHtml(s.slug)}" data-cat="${escHtml(s.category)}" data-search="${escHtml(
        `${s.slug} ${s.title} ${s.description} ${s.tags.join(' ')} ${s.category}`.toLowerCase()
      )}">
        <div>
          <div class="card-top">
            <span class="cat-badge">${escHtml(s.categoryShort)}</span>
            <span class="tok-meta">~${s.estTokens} tok · ${s.lines}L</span>
          </div>
          <h3><a href="/skills/${escHtml(s.slug)}/">${escHtml(s.title)}</a></h3>
          <div class="skill-slug">${escHtml(s.slug)}</div>
          <p class="skill-desc">${escHtml(s.description)}</p>
        </div>
        <div>
          <div class="tag-row">
            ${s.tags
              .slice(0, 5)
              .map((t) => `<span class="tag">${escHtml(t)}</span>`)
              .join('')}
          </div>
          <div class="card-actions">
            <button type="button" class="btn-ghost toggle-bundle" data-slug="${escHtml(s.slug)}">+ Add to bundle</button>
            <a href="/skills/${escHtml(s.slug)}/" style="font-family:var(--font-mono);font-size:0.78rem;">Read playbook -></a>
          </div>
        </div>
      </article>`
    )
    .join('\n');

  const packButtons = Object.entries(STACK_PACKS)
    .map(([id, p]) => `<button type="button" class="pack-pill" data-pack="${escHtml(id)}" title="${escHtml(p.description)}">${escHtml(id)} (${p.skills.length})</button>`)
    .join('');

  const ecoCards = ECOSYSTEM_REPOS.map(
    (r) => `<div class="eco-card">
      <span class="cat-badge">${escHtml(r.badge)}</span>
      <h3><a href="${escHtml(r.url)}" target="_blank" rel="noopener">makpromak/${escHtml(r.name)}</a></h3>
      <p style="color:var(--ink-secondary);font-size:0.86rem;margin:0;">${escHtml(r.desc)}</p>
    </div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>50 Production AI Agent Skills + Auto-Stack CLI &amp; MCP Router | Makary Pro (@MakaryProAI)</title>
  <meta name="description" content="50 senior-grade production AI coding agent skills for Claude Code, Cursor (.mdc), OpenAI Codex, Google Antigravity, Gemini CLI, Windsurf &amp; Copilot. Zero-dependency auto-stack CLI, on-demand MCP router &amp; llms.txt GEO hub.">
  <link rel="canonical" href="${SITE_URL}/">
  <link rel="alternate" type="text/markdown" href="${SITE_URL}/llms.txt" title="llms.txt AI Index">
  <meta property="og:type" content="website">
  <meta property="og:title" content="50 Production AI Agent Skills + Auto-Stack CLI &amp; MCP Router">
  <meta property="og:description" content="Drop-in senior engineering playbooks for Next.js 15, Supabase RLS, GEO/llms.txt, MCP, FastAPI, Stripe, Docker, Remotion &amp; Playwright. Zero dependencies, MIT licensed.">
  <meta property="og:url" content="${SITE_URL}/">
  <meta property="og:image" content="${SITE_URL}/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Makary Pro — 50 Production AI Agent Skills + Auto-Stack CLI + MCP Router">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE_URL}/og-cover.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="/"><span class="brand-mark"></span> MAKARY PRO // AGENT SKILLS</a>
      <nav class="nav-links" aria-label="Primary">
        <a href="#catalog">50 Skills</a>
        <a href="#ecosystem">8 OSS Kits</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/llms-full.txt">llms-full.txt</a>
        <a href="/skills.json">skills.json</a>
        <a href="${GH_REPO_URL}" target="_blank" rel="noopener">GitHub ★</a>
        <a href="https://www.youtube.com/@MakaryProAI" target="_blank" rel="noopener">@MakaryProAI</a>
      </nav>
    </div>
  </header>

  <section class="hero">
    <div class="wrap">
      <span class="eyebrow">MIT Open Source · 50 12-Gate Verified Playbooks · Zero Dependencies</span>
      <h1>Stop feeding coding agents generic 15-line prompts. Install senior production guardrails.</h1>
      <p class="hero-sub">
        Auto-detect your repository stack or cherry-pick from <strong>50 battle-tested skills</strong> across Next.js 15, Supabase RLS, 2026 GEO/<code>llms.txt</code>, MCP servers, FastAPI, Stripe webhooks, Docker hardening, Remotion 4, and Playwright — compiled natively for Claude Code, Cursor (<code>.mdc</code>), Codex, Antigravity, Windsurf, and Copilot.
      </p>

      <div class="instrument" role="region" aria-label="Interactive Skill Command Builder">
        <div class="instrument-bar">
          <div class="target-tabs" role="tablist" aria-label="Agent target format">
            <button type="button" class="tab-btn active" data-target="all">All Agents (.claude + .agents + .mdc)</button>
            <button type="button" class="tab-btn" data-target="claude">Claude Code</button>
            <button type="button" class="tab-btn" data-target="cursor">Cursor (.mdc)</button>
            <button type="button" class="tab-btn" data-target="agents">Codex / Antigravity</button>
            <button type="button" class="tab-btn" data-target="copilot">GitHub Copilot</button>
          </div>
          <button type="button" class="btn-ghost" id="btn-reset-auto">Reset to Auto-Detect</button>
        </div>

        <div class="cmd-row">
          <div class="cmd-text"><span class="cmd-prompt">$</span><span id="live-cmd">curl -fsSL ${SITE_URL}/install.sh | bash -s -- --recommend</span></div>
          <button type="button" class="btn-primary" id="btn-copy-hero">Copy command</button>
        </div>

        <div class="pack-strip">
          <span class="pack-label">Stack Packs:</span>
          ${packButtons}
        </div>
      </div>
    </div>
  </section>

  <main class="wrap" id="catalog">
    <div class="controls">
      <input type="search" id="skill-search" class="search-input" aria-label="Search 50 skills" placeholder="Press / to search 50 skills (supabase rls, llms.txt, stripe, nextjs 15, mcp)...">
      <select id="cat-filter" class="cat-select" aria-label="Filter by engineering track">
        <option value="">All 10 Engineering Tracks (50 skills)</option>
        ${CATEGORIES.map((c) => `<option value="${escHtml(c.id)}">${escHtml(c.id)} — ${escHtml(c.short)} (5)</option>`).join('')}
      </select>
    </div>

    <div class="stats-bar">
      <span id="results-count">Showing all 50 verified production skills</span>
      <span>Agent &amp; GEO endpoints: <a href="/llms.txt">/llms.txt</a> · <a href="/llms-full.txt">/llms-full.txt</a> · <a href="/skills.json">/skills.json</a></span>
    </div>

    <div class="skills-grid" id="skills-grid">
      ${cardsHtml}
    </div>

    <section id="ecosystem">
      <h2 class="section-heading">Makary Pro Open-Source AI Systems Ecosystem</h2>
      <p style="color:var(--ink-secondary);margin:0 0 12px;">Every repository is MIT-licensed, zero-bloat, and demonstrated in production on <a href="https://www.youtube.com/@MakaryProAI" target="_blank" rel="noopener">YouTube (@MakaryProAI)</a> and <a href="https://t.me/MAKARYYOUTUBE" target="_blank" rel="noopener">Telegram (@MAKARYYOUTUBE)</a>.</p>
      <div class="eco-grid">
        ${ecoCards}
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap">
      Built by <strong>Makariy Ivonchik (Makary Pro — AI Systems)</strong> · <a href="https://github.com/makpromak" target="_blank" rel="noopener">github.com/makpromak</a> · <a href="https://www.youtube.com/@MakaryProAI" target="_blank" rel="noopener">YouTube @MakaryProAI</a> · <a href="https://t.me/MAKARYYOUTUBE" target="_blank" rel="noopener">Telegram @MAKARYYOUTUBE</a>
    </div>
  </footer>

  <script>
    (function () {
      const SITE = ${JSON.stringify(SITE_URL)};
      let currentTarget = 'all';
      let currentPack = '';
      const selected = new Set();

      const cmdEl = document.getElementById('live-cmd');
      const searchEl = document.getElementById('skill-search');
      const catEl = document.getElementById('cat-filter');
      const countEl = document.getElementById('results-count');
      const cards = Array.from(document.querySelectorAll('.skill-card'));

      const urlCat = new URLSearchParams(window.location.search).get('cat');
      if (urlCat) catEl.value = urlCat;

      function updateCommand() {
        const targetFlag = currentTarget === 'all' ? '' : ' --target ' + currentTarget;
        if (selected.size > 0) {
          cmdEl.textContent = 'curl -fsSL ' + SITE + '/install.sh | bash -s -- ' + Array.from(selected).join(' ') + targetFlag;
        } else if (currentPack) {
          cmdEl.textContent = 'curl -fsSL ' + SITE + '/install.sh | bash -s -- --pack ' + currentPack + targetFlag;
        } else {
          cmdEl.textContent = 'curl -fsSL ' + SITE + '/install.sh | bash -s -- --recommend' + targetFlag;
        }
      }

      function applyFilter() {
        const q = searchEl.value.trim().toLowerCase();
        const terms = q.split(/\\s+/).filter(Boolean);
        const cat = catEl.value;
        let visible = 0;
        cards.forEach((card) => {
          const matchCat = !cat || card.dataset.cat === cat;
          const hay = card.dataset.search;
          const matchQ = !terms.length || terms.every((t) => hay.includes(t));
          const show = matchCat && matchQ;
          card.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        countEl.textContent = visible === cards.length
          ? 'Showing all ' + cards.length + ' verified production skills'
          : 'Showing ' + visible + ' of ' + cards.length + ' skills';
      }

      document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
          this.classList.add('active');
          currentTarget = this.dataset.target;
          updateCommand();
        });
      });

      document.querySelectorAll('.pack-pill').forEach((pill) => {
        pill.addEventListener('click', function () {
          selected.clear();
          cards.forEach((c) => {
            c.classList.remove('selected');
            c.querySelector('.toggle-bundle').textContent = '+ Add to bundle';
          });
          const wasActive = this.classList.contains('active');
          document.querySelectorAll('.pack-pill').forEach((p) => p.classList.remove('active'));
          if (!wasActive) {
            this.classList.add('active');
            currentPack = this.dataset.pack;
          } else {
            currentPack = '';
          }
          updateCommand();
        });
      });

      document.querySelectorAll('.toggle-bundle').forEach((btn) => {
        btn.addEventListener('click', function () {
          const slug = this.dataset.slug;
          const card = this.closest('.skill-card');
          currentPack = '';
          document.querySelectorAll('.pack-pill').forEach((p) => p.classList.remove('active'));
          if (selected.has(slug)) {
            selected.delete(slug);
            card.classList.remove('selected');
            this.textContent = '+ Add to bundle';
          } else {
            selected.add(slug);
            card.classList.add('selected');
            this.textContent = 'Selected (' + selected.size + ')';
          }
          updateCommand();
        });
      });

      document.getElementById('btn-reset-auto').addEventListener('click', () => {
        selected.clear();
        currentPack = '';
        document.querySelectorAll('.pack-pill').forEach((p) => p.classList.remove('active'));
        cards.forEach((c) => {
          c.classList.remove('selected');
          c.querySelector('.toggle-bundle').textContent = '+ Add to bundle';
        });
        updateCommand();
      });

      document.getElementById('btn-copy-hero').addEventListener('click', function () {
        navigator.clipboard.writeText(cmdEl.textContent);
        const prev = this.textContent;
        this.textContent = 'Copied!';
        setTimeout(() => { this.textContent = prev; }, 1400);
      });

      searchEl.addEventListener('input', applyFilter);
      catEl.addEventListener('change', applyFilter);
      window.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== searchEl) {
          e.preventDefault();
          searchEl.focus();
        }
      });
      applyFilter();
    })();
  </script>
</body>
</html>`;
}

function buildSitemapXml(skills) {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/llms.txt`,
    `${SITE_URL}/llms-full.txt`,
    `${SITE_URL}/skills.json`,
    ...skills.map((s) => `${SITE_URL}/skills/${s.slug}/`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

// Run full validation & build
const validation = validateSkills(undefined, { expectedCount: 50 });
if (!validation.ok) {
  console.error('Cannot build registry/site — skill validation failed:');
  for (const e of validation.errors) console.error(' -', e);
  process.exit(1);
}

const skills = loadAllSkills();
const registryJson = JSON.stringify(buildRegistryJson(skills), null, 2);
const llmsTxt = buildLlmsTxt(skills);
const llmsFullTxt = buildLlmsFullTxt(skills);
const repoReadme = buildRepoReadme(skills);
const installSh = fs.readFileSync(path.join(REPO_ROOT, 'install.sh'), 'utf8');
const licenseTxt = fs.readFileSync(path.join(REPO_ROOT, 'LICENSE'), 'utf8');

// 1. Write artifacts inside agent-skills repo
fs.mkdirSync(path.join(REPO_ROOT, 'registry'), { recursive: true });
fs.writeFileSync(path.join(REPO_ROOT, 'registry/skills.json'), registryJson, 'utf8');
fs.writeFileSync(path.join(REPO_ROOT, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(REPO_ROOT, 'llms-full.txt'), llmsFullTxt, 'utf8');
fs.writeFileSync(path.join(REPO_ROOT, 'README.md'), repoReadme, 'utf8');

// 2. Write static SEO + GEO Hub inside makpromak.github.io
fs.mkdirSync(path.join(SITE_ROOT, '.well-known'), { recursive: true });
fs.writeFileSync(path.join(SITE_ROOT, '.nojekyll'), '', 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'LICENSE'), licenseTxt, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'styles.css'), buildSiteStyles(), 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'index.html'), buildHomePage(skills), 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'llms-full.txt'), llmsFullTxt, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'skills.json'), registryJson, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, '.well-known/agent-skills.json'), registryJson, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'install.sh'), installSh, 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'sitemap.xml'), buildSitemapXml(skills), 'utf8');
fs.writeFileSync(path.join(SITE_ROOT, 'robots.txt'), buildRobotsTxt(), 'utf8');
fs.writeFileSync(
  path.join(SITE_ROOT, 'README.md'),
  `# makpromak.github.io — 50 Production AI Agent Skills & GEO Hub\n\nLive interactive skill explorer, bundle builder, \`llms.txt\` / \`llms-full.txt\` GEO endpoints, and \`skills.json\` agent discovery API for **[makpromak/agent-skills](${GH_REPO_URL})**.\n\n- **Live Hub:** ${SITE_URL}\n- **AI Index (\`llms.txt\`):** ${SITE_URL}/llms.txt\n- **Full 50-Skill Corpus (\`llms-full.txt\`):** ${SITE_URL}/llms-full.txt\n- **Machine-Readable Registry:** ${SITE_URL}/skills.json\n`,
  'utf8'
);

for (const skill of skills) {
  const dir = path.join(SITE_ROOT, 'skills', skill.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildSkillDetailPage(skill, skills), 'utf8');
  fs.writeFileSync(path.join(dir, 'SKILL.md'), skill.raw, 'utf8');
}

console.log(
  `BUILT SUCCESSFULLY: ${skills.length} skills, registry/skills.json, llms.txt, llms-full.txt, README.md, and ${
    skills.length * 2 + 10
  } static files in makpromak.github.io!`
);
