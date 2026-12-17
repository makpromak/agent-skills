import fs from 'node:fs';
import path from 'node:path';

export function detectProjectSignals(cwd = process.cwd()) {
  const signals = new Set();
  const reasons = new Map();
  const add = (skillSlug, reason) => {
    if (!reasons.has(skillSlug)) reasons.set(skillSlug, []);
    if (!reasons.get(skillSlug).includes(reason)) reasons.get(skillSlug).push(reason);
  };

  const exists = (rel) => fs.existsSync(path.join(cwd, rel));
  const existsAny = (rels) => rels.find((r) => exists(r));

  // Always helpful baseline skills for AI coding repos
  add('blind-10-point-qa-auditor', 'baseline clean-context quality gate for AI-authored changes');
  add('secrets-env-supply-chain', 'baseline .env & supply-chain hygiene');

  if (existsAny(['CLAUDE.md', 'AGENTS.md', '.claude', '.agents', '.cursor'])) {
    signals.add('ai-agent-workspace');
    add('claude-code-workflow-architect', 'detected CLAUDE.md / AGENTS.md / agent config folder');
    add('ai-agent-mcp-security-audit', 'detected local AI coding agent configuration');
  }

  if (existsAny(['.mcp.json', 'mcp.json', '.cursor/mcp.json'])) {
    signals.add('mcp');
    add('mcp-server-architect', 'detected MCP server configuration');
    add('ai-agent-mcp-security-audit', 'detected MCP server definitions');
  }

  // Node / TypeScript ecosystem
  const pkgPath = path.join(cwd, 'package.json');
  if (fs.existsSync(pkgPath)) {
    signals.add('node');
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      const deps = {
        ...(pkg.dependencies || {}),
        ...(pkg.devDependencies || {}),
        ...(pkg.peerDependencies || {}),
      };
      const hasDep = (prefixOrExact) =>
        Object.keys(deps).some((k) => k === prefixOrExact || k.startsWith(prefixOrExact));
      const kwSet = new Set([
        ...(Array.isArray(pkg.keywords) ? pkg.keywords.map((k) => String(k).toLowerCase()) : []),
        ...String(pkg.name || '').toLowerCase().split(/[@/_-]+/).filter(Boolean),
      ]);

      if (pkg.bin || kwSet.has('cli')) {
        add('zero-dep-cli-tool-design', 'detected CLI binary / keyword in package.json');
      }
      if (kwSet.has('remotion')) {
        add('remotion-programmatic-video', 'detected Remotion project metadata');
        add('ffmpeg-videotoolbox-audio-lufs', 'detected video pipeline metadata');
      }
      if (kwSet.has('mcp') || kwSet.has('mcp-server')) {
        add('mcp-server-architect', 'detected MCP package metadata');
      }
      if (kwSet.has('open-source') || (pkg.license === 'MIT' && pkg.repository)) {
        add('open-source-github-seo-launch', 'detected public open-source package metadata');
      }
      if (pkg.workspaces || existsAny(['pnpm-workspace.yaml', 'turbo.json'])) {
        add('monorepo-turborepo-pnpm', 'detected monorepo workspaces / turbo.json');
      }
      if (hasDep('typescript') || exists('tsconfig.json')) {
        signals.add('typescript');
        add('typescript-strict-architecture', 'detected TypeScript project');
      }
      if (hasDep('next') || existsAny(['next.config.js', 'next.config.mjs', 'next.config.ts'])) {
        signals.add('nextjs');
        add('nextjs-15-app-router', 'detected Next.js dependency/config');
        add('core-web-vitals-lcp-inp', 'detected Next.js web application');
        add('technical-seo-jsonld-schema', 'detected Next.js web application');
        add('geo-llms-txt-ai-search', 'detected web application eligible for AI search / llms.txt');
      }
      if (hasDep('react')) {
        signals.add('react');
        add('react-19-composition-perf', 'detected React dependency');
        add('anti-slop-editorial-ui', 'detected React frontend UI');
        add('wcag-a11y-keyboard-audit', 'detected interactive frontend UI');
      }
      if (hasDep('tailwindcss') || existsAny(['tailwind.config.js', 'tailwind.config.ts', 'postcss.config.mjs'])) {
        add('tailwind-v4-design-tokens', 'detected Tailwind CSS');
      }
      if (hasDep('framer-motion') || hasDep('motion') || hasDep('gsap')) {
        add('purposeful-ui-motion', 'detected motion/animation library');
      }
      if (hasDep('@supabase/supabase-js') || hasDep('@supabase/ssr') || exists('supabase')) {
        signals.add('supabase');
        add('supabase-rls-auth-architect', 'detected Supabase SDK or supabase/ directory');
        add('postgres-schema-indexing', 'detected Postgres/Supabase backing store');
      }
      if (hasDep('prisma') || hasDep('@prisma/client') || hasDep('drizzle-orm') || exists('prisma')) {
        add('prisma-drizzle-query-tuning', 'detected Prisma or Drizzle ORM');
        add('postgres-schema-indexing', 'detected relational ORM');
      }
      if (hasDep('pg') || hasDep('postgres')) {
        add('postgres-schema-indexing', 'detected Postgres driver');
      }
      if (hasDep('stripe') || hasDep('@stripe/stripe-js')) {
        add('stripe-webhooks-idempotent-billing', 'detected Stripe SDK');
      }
      if (hasDep('better-auth') || hasDep('next-auth') || hasDep('@SimpleWebAuthn/server') || hasDep('arctic')) {
        add('oauth2-passkeys-session-auth', 'detected authentication library');
      }
      if (hasDep('bullmq') || hasDep('ioredis') || hasDep('redis')) {
        add('redis-bullmq-idempotent-workers', 'detected Redis / BullMQ');
      }
      if (hasDep('ai') || hasDep('@ai-sdk/') || hasDep('openai') || hasDep('@anthropic-ai/sdk')) {
        add('prompt-structured-outputs', 'detected LLM / AI SDK dependency');
        add('ai-streaming-chat-ui', 'detected AI SDK in Node/frontend project');
        add('llm-evals-regression-gate', 'detected LLM integration requiring regression evals');
      }
      if (hasDep('@modelcontextprotocol/sdk')) {
        add('mcp-server-architect', 'detected @modelcontextprotocol/sdk');
      }
      if (hasDep('@playwright/test') || hasDep('playwright')) {
        add('playwright-e2e-flake-free', 'detected Playwright');
        add('headless-chrome-cdp-extraction', 'detected browser automation stack');
      }
      if (hasDep('vitest')) {
        add('vitest-contract-testing', 'detected Vitest');
      }
      if (hasDep('remotion') || hasDep('@remotion/cli') || existsAny(['remotion.config.ts', 'remotion.config.mjs'])) {
        add('remotion-programmatic-video', 'detected Remotion video project');
        add('ffmpeg-videotoolbox-audio-lufs', 'detected programmatic video pipeline');
      }
      if (hasDep('three') || hasDep('@react-three/fiber')) {
        add('threejs-r3f-shader-perf', 'detected Three.js / React Three Fiber');
      }
      if (hasDep('d3') || hasDep('recharts') || hasDep('visx')) {
        add('svg-canvas-dataviz-engineering', 'detected data-visualization library');
      }
      if (hasDep('grammy') || hasDep('telegraf') || hasDep('@tma.js/') || hasDep('@telegram-apps/')) {
        add('telegram-mini-app-serverless', 'detected Telegram Bot / Mini App SDK');
      }
      if (hasDep('wrangler') || existsAny(['wrangler.toml', 'wrangler.json', 'wrangler.jsonc'])) {
        add('cloudflare-workers-edge-stack', 'detected Cloudflare Workers / Wrangler');
      }
      if (hasDep('@opentelemetry/api') || hasDep('pino')) {
        add('opentelemetry-structured-observability', 'detected OpenTelemetry / structured logging');
      }
    } catch {
      // ignore malformed package.json
    }
  }

  // Python ecosystem
  const pyFile = existsAny(['pyproject.toml', 'requirements.txt', 'uv.lock']);
  if (pyFile) {
    signals.add('python');
    add('python-uv-ruff-modern-stack', `detected ${pyFile}`);
    const pyText = fs.readFileSync(path.join(cwd, pyFile), 'utf8').toLowerCase();
    if (pyText.includes('fastapi') || pyText.includes('pydantic') || pyText.includes('uvicorn')) {
      add('fastapi-async-production', 'detected FastAPI / Pydantic');
      add('owasp-api-rate-limiting', 'detected Python HTTP API service');
    }
    if (pyText.includes('pgvector') || pyText.includes('qdrant') || pyText.includes('langchain') || pyText.includes('llamaindex')) {
      add('hybrid-rag-pgvector', 'detected vector retrieval / RAG stack');
    }
    if (pyText.includes('openai') || pyText.includes('anthropic') || pyText.includes('litellm')) {
      add('prompt-structured-outputs', 'detected Python LLM client');
      add('llm-evals-regression-gate', 'detected Python LLM integration');
    }
    if (pyText.includes('aiogram') || pyText.includes('python-telegram-bot')) {
      add('telegram-mini-app-serverless', 'detected Python Telegram bot SDK');
    }
    if (pyText.includes('livekit') || pyText.includes('pipecat') || pyText.includes('aiortc')) {
      add('realtime-voice-webrtc-agent', 'detected real-time voice / WebRTC library');
    }
  }

  // Infra & Ops files
  if (existsAny(['Dockerfile', 'docker-compose.yml', 'docker-compose.yaml', 'compose.yml'])) {
    signals.add('docker');
    add('docker-multistage-hardening', 'detected Dockerfile / Compose');
  }
  if (exists('.github/workflows')) {
    signals.add('github-actions');
    add('github-actions-cicd-security', 'detected .github/workflows/');
  }
  if (existsAny(['Caddyfile', 'deploy/Caddyfile'])) {
    add('vps-caddy-systemd-zero-downtime', 'detected Caddyfile');
  }
  if (existsAny(['public/llms.txt', 'llms.txt'])) {
    add('geo-llms-txt-ai-search', 'detected existing llms.txt');
  }

  return { signals: [...signals], reasons };
}

export function recommendSkillsForProject(cwd, allSkills, maxResults = 12) {
  const { signals, reasons } = detectProjectSignals(cwd);
  const bySlug = new Map(allSkills.map((s) => [s.slug, s]));
  const recommendations = [];

  for (const [slug, whyList] of reasons.entries()) {
    const skill = bySlug.get(slug);
    if (!skill) continue;
    recommendations.push({
      slug: skill.slug,
      title: skill.title,
      category: skill.category,
      description: skill.description,
      reasons: whyList,
      priorityScore: whyList.length * 10 + (slug.includes('security') || slug.includes('rls') ? 5 : 0),
    });
  }

  recommendations.sort((a, b) => b.priorityScore - a.priorityScore || a.slug.localeCompare(b.slug));
  return {
    cwd,
    detectedSignals: signals,
    recommended: recommendations.slice(0, maxResults),
  };
}
