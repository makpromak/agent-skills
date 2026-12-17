# Agent Skills — 50 Production AI Coding Skills + Auto-Stack CLI + MCP Router

[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Skills: 50 Verified](https://img.shields.io/badge/Production_Skills-50_Verified-38BDF8?style=for-the-badge)](https://makpromak.github.io)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-F59E0B?style=for-the-badge)](#30-second-quickstart)
[![GEO Ready: llms.txt](https://img.shields.io/badge/GEO-llms.txt_%2B_JSON_Registry-22C55E?style=for-the-badge)](https://makpromak.github.io/llms.txt)
[![YouTube](https://img.shields.io/badge/YouTube-@MakaryProAI-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@MakaryProAI)

**50 senior-staff-grade engineering skills (`SKILL.md`), an automatic codebase stack recommender CLI, a multi-agent format compiler, and an on-demand JSON-RPC 2.0 MCP skill router for Claude Code, Cursor (`.mdc`), OpenAI Codex, Google Antigravity, Gemini CLI, Windsurf, and GitHub Copilot.**

- **Interactive 50-Skill Explorer & Bundle Builder:** **[https://makpromak.github.io](https://makpromak.github.io)**
- **AI Search / GEO Endpoints:** [`llms.txt`](https://makpromak.github.io/llms.txt) · [`llms-full.txt`](https://makpromak.github.io/llms-full.txt) · [`skills.json`](https://makpromak.github.io/skills.json)

> Built in production by **[Makariy Ivonchik (@MakaryProAI)](https://www.youtube.com/@MakaryProAI)** — zero 15-line prompt fluff. Every single skill passes a **12-gate automated validator** enforcing real failure modes, copy-pasteable production code, hard `NEVER` guardrails, and executable CLI verification gates.

---

## Why Developers Switch to `@makpromak/agent-skills`

1. **Auto-Stack Recommender (`--recommend`):** Point the CLI at any repo. It inspects `package.json`, `pyproject.toml`, `Dockerfile`, `supabase/`, `prisma/`, `next.config.*`, `remotion.config.*`, and `.github/workflows/` — then installs ONLY the 5–10 skills your codebase actually uses.
2. **Compile Once -> Every Coding Agent:** Installs native `.claude/skills/<id>/SKILL.md`, `.agents/skills/<id>/SKILL.md` (Codex / Antigravity / Gemini CLI), `.cursor/rules/<id>.mdc` (with `globs` & `alwaysApply: false`), `.windsurf/rules/`, and `.github/instructions/<id>.instructions.md` (GitHub Copilot).
3. **Zero-Context-Bloat MCP Router (`agent-skills mcp`):** Don't stuff 50 skills (~106,400 tokens) into every prompt. Run `agent-skills mcp` so your agent searches and loads the exact ~2,100-token skill **on demand** mid-task.
4. **Built for 2026 GEO & Agent Discovery:** Ships native `llms.txt`, `llms-full.txt`, SHA-256 verified `skills.json`, and 50 static documentation endpoints.

---

## 30-Second Quickstart

### Option A — 1-Line Auto-Detect & Install for Your Current Project
```bash
# Auto-detect your repo's stack (Next.js, Supabase, FastAPI, Docker, Stripe, etc.) and install matching skills:
curl -fsSL https://makpromak.github.io/install.sh | bash -s -- --recommend

# Or install a curated Stack Pack into Claude Code + Cursor + Codex/Antigravity simultaneously:
curl -fsSL https://makpromak.github.io/install.sh | bash -s -- --pack saas-nextjs-supabase
```

### Option B — Clone Locally for CLI Search, Custom Targets & Validation
```bash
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
```

### Option C — Run as an On-Demand MCP Server (Claude Code / Cursor / Antigravity)
Add to your `.mcp.json` or `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "agent-skills": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/agent-skills/bin/agent-skills.mjs", "mcp"]
    }
  }
}
```
Exposes 4 zero-latency MCP tools: `search_skills`, `get_skill`, `recommend_project_skills`, and `list_skill_packs`.

---

## 8 Curated Stack Packs (1-Command Bundles)

| Pack ID | Stack Focus | 1-Line Install Command |
| :--- | :--- | :--- |
| **`saas-nextjs-supabase`** | Next.js 15 + Supabase + Stripe SaaS Pack (8 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack saas-nextjs-supabase` |
| **`ai-agent-mcp`** | AI Agent, MCP & Multi-Agent Builder Pack (7 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack ai-agent-mcp` |
| **`seo-geo-growth`** | 2026 GEO (AI Search) + Technical SEO Pack (6 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack seo-geo-growth` |
| **`python-fastapi-rag`** | Python uv + FastAPI + Hybrid pgvector RAG Pack (7 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack python-fastapi-rag` |
| **`devsecops-hardening`** | DevSecOps & Production Hardening Pack (7 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack devsecops-hardening` |
| **`programmatic-video`** | Programmatic Video, Motion & Media Factory Pack (6 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack programmatic-video` |
| **`telegram-edge-bots`** | Telegram Mini Apps & Edge Serverless Pack (5 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack telegram-edge-bots` |
| **`dx-oss-maintainer`** | Open-Source Maintainer & Strict DX Pack (6 skills) | `curl -fsSL https://makpromak.github.io/install.sh \| bash -s -- --pack dx-oss-maintainer` |

---

## Complete 50-Skill Catalog (10 Engineering Tracks)

### `01-ai-agents-mcp` — AI Agents, MCP & Multi-Agent Orchestration
> MCP servers, CLAUDE.md/AGENTS.md architecture, 5-agent debate routing, 10-point blind QA, and strict JSON structured outputs.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[blind-10-point-qa-auditor](skills/01-ai-agents-mcp/blind-10-point-qa-auditor/SKILL.md)** | Eliminate LLM self-grading bias with clean-context Author-vs-Auditor separation and a binary 10-gate Quality Gate rubric covering spec compliance, API accuracy, security, edge cases, and regressions. | `blind-qa` `quality-gate` `code-review` `subagent-audit` | [Web](https://makpromak.github.io/skills/blind-10-point-qa-auditor/) · ~2153 tok |
| **[claude-code-workflow-architect](skills/01-ai-agents-mcp/claude-code-workflow-architect/SKILL.md)** | Design lean CLAUDE.md and AGENTS.md repositories under 16KB using progressive context disclosure, git worktree isolation for parallel coding agents, and deterministic PreToolUse/PostToolUse verification hooks. | `claude-code` `agents-md` `git-worktree` `context-engineering` | [Web](https://makpromak.github.io/skills/claude-code-workflow-architect/) · ~1998 tok |
| **[mcp-server-architect](skills/01-ai-agents-mcp/mcp-server-architect/SKILL.md)** | Architect production TypeScript and Python Model Context Protocol (MCP) servers over stdio and Streamable HTTP with strict Zod/Pydantic bounds, stdout purity, pagination caps, and recoverable isError tool responses. | `mcp` `model-context-protocol` `json-rpc` `typescript` | [Web](https://makpromak.github.io/skills/mcp-server-architect/) · ~2468 tok |
| **[multi-agent-debate-orchestrator](skills/01-ai-agents-mcp/multi-agent-debate-orchestrator/SKILL.md)** | Orchestrate 5-role parallel AI agent debates (Scout, Advocate, Skeptic, Security Veto, Synthesizer) with asymmetric model routing for 60%+ token savings, strict JSON ballots, and hard risk vetoes. | `multi-agent` `orchestration` `agent-debate` `model-routing` | [Web](https://makpromak.github.io/skills/multi-agent-debate-orchestrator/) · ~2442 tok |
| **[prompt-structured-outputs](skills/01-ai-agents-mcp/prompt-structured-outputs/SKILL.md)** | Engineer deterministic LLM API pipelines using strict JSON Schema structured outputs, static-first prompt caching layouts for 80%+ KV cache hits, truncation guards, and bounded Zod repair loops. | `structured-outputs` `json-schema` `prompt-caching` `zod` | [Web](https://makpromak.github.io/skills/prompt-structured-outputs/) · ~2359 tok |

### `02-rag-voice-telegram` — RAG, Hybrid Search, Streaming & Telegram Mini Apps
> pgvector + BM25 hybrid RRF retrieval, resilient AI chat streaming, CI LLM evals, Telegram Mini Apps & serverless bots, and low-latency WebRTC voice.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[ai-streaming-chat-ui](skills/02-rag-voice-telegram/ai-streaming-chat-ui/SKILL.md)** | Ship resilient SSE and Vercel AI SDK streaming chat UIs with smart scroll-lock release on user scroll-up, AbortController cancellation cleanup, typed tool-call states, and jittered Retry-After backoff. | `streaming-ui` `sse` `vercel-ai-sdk` `react-chat` | [Web](https://makpromak.github.io/skills/ai-streaming-chat-ui/) · ~2501 tok |
| **[hybrid-rag-pgvector](skills/02-rag-voice-telegram/hybrid-rag-pgvector/SKILL.md)** | Build production PostgreSQL hybrid RAG combining pgvector HNSW cosine search and BM25/tsvector lexical retrieval via SQL Reciprocal Rank Fusion (RRF k=60), breadcrumb chunking, reranking, and citations. | `rag` `pgvector` `hybrid-search` `rrf` | [Web](https://makpromak.github.io/skills/hybrid-rag-pgvector/) · ~2108 tok |
| **[llm-evals-regression-gate](skills/02-rag-voice-telegram/llm-evals-regression-gate/SKILL.md)** | Gate CI/CD pull requests with a two-tier LLM evaluation harness combining deterministic schema/tool/citation assertions, position-debiased binary LLM-as-Judge rubrics, golden datasets, and cost budgets. | `llm-evals` `ci-cd` `llm-as-judge` `regression-testing` | [Web](https://makpromak.github.io/skills/llm-evals-regression-gate/) · ~2239 tok |
| **[realtime-voice-webrtc-agent](skills/02-rag-voice-telegram/realtime-voice-webrtc-agent/SKILL.md)** | Architect sub-500ms WebRTC and WebSocket voice AI agents with AudioWorklet PCM ring buffers, debounced VAD barge-in interruption, instant TTS buffer flushing, turn state machines, and transcript sync. | `voice-ai` `webrtc` `audioworklet` `vad-barge-in` | [Web](https://makpromak.github.io/skills/realtime-voice-webrtc-agent/) · ~2412 tok |
| **[telegram-mini-app-serverless](skills/02-rag-voice-telegram/telegram-mini-app-serverless/SKILL.md)** | Build secure Telegram Mini Apps and idempotent serverless bots with server-side WebAppData HMAC-SHA256 initData validation, auth_date freshness, update_id deduplication, sub-2s ACKs, and Stars ledgers. | `telegram-mini-app` `tma` `telegram-bot` `serverless-webhooks` | [Web](https://makpromak.github.io/skills/telegram-mini-app-serverless/) · ~2483 tok |

### `03-frontend-react-nextjs` — Next.js 15, React 19, Design Systems & Motion
> Next.js 15 App Router zero-waterfall rules, React 19 composition, Tailwind v4 OKLCH tokens, anti-slop editorial UI, and 60fps micro-interactions.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[anti-slop-editorial-ui](skills/03-frontend-react-nextjs/anti-slop-editorial-ui/SKILL.md)** | Eliminate generic AI-generated frontend cliches by enforcing editorial typography pairing, asymmetric layout rhythm, tabular-nums data precision, hairline structural grids, and complete 4-state UI coverage (loading, empty, error, populated). | `ui-design` `editorial-ui` `anti-slop` `typography` | [Web](https://makpromak.github.io/skills/anti-slop-editorial-ui/) · ~2491 tok |
| **[nextjs-15-app-router](skills/03-frontend-react-nextjs/nextjs-15-app-router/SKILL.md)** | Architect zero-waterfall Next.js 15 and React 19 App Router apps with awaited async request APIs, parallel Suspense streaming, Zod-typed Server Actions, surgical cache tags, and strict client-leaf isolation. | `nextjs-15` `app-router` `react-19` `server-components` | [Web](https://makpromak.github.io/skills/nextjs-15-app-router/) · ~2279 tok |
| **[purposeful-ui-motion](skills/03-frontend-react-nextjs/purposeful-ui-motion/SKILL.md)** | Build 60fps/120fps purposeful UI micro-interactions animating only compositor transform, opacity, or non-zero clip-path reveals, with fast exits (120-160ms), responsive entrances (180-240ms), tactile feedback, and strict prefers-reduced-motion support. | `ui-motion` `animation` `micro-interactions` `60fps` | [Web](https://makpromak.github.io/skills/purposeful-ui-motion/) · ~2119 tok |
| **[react-19-composition-perf](skills/03-frontend-react-nextjs/react-19-composition-perf/SKILL.md)** | Refactor React 19 components for scale and zero wasted renders using compound context slots, native ref props without forwardRef, useActionState, useOptimistic, direct imports without barrel files, and effect-free derived state. | `react-19` `composition` `performance` `compound-components` | [Web](https://makpromak.github.io/skills/react-19-composition-perf/) · ~2245 tok |
| **[tailwind-v4-design-tokens](skills/03-frontend-react-nextjs/tailwind-v4-design-tokens/SKILL.md)** | Configure Tailwind CSS v4 CSS-first design systems using @import tailwindcss, @theme inline blocks, perceptual OKLCH semantic surface/ink/border tokens, dark-mode elevation hierarchy, fluid clamp typography, and accessible focus-visible rings. | `tailwind-v4` `design-tokens` `oklch` `css-variables` | [Web](https://makpromak.github.io/skills/tailwind-v4-design-tokens/) · ~2256 tok |

### `04-seo-geo-growth` — GEO (AI Search), Technical SEO & Conversion
> llms.txt & AI search optimization for ChatGPT/Perplexity, lossless JSON-LD @graph schemas, Core Web Vitals (LCP/INP), dynamic OG cards, and SaaS landing craft.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[core-web-vitals-lcp-inp](skills/04-seo-geo-growth/core-web-vitals-lcp-inp/SKILL.md)** | Engineer sub-1.8s LCP, sub-100ms INP, and under-0.02 CLS by prioritizing eager high-fetchpriority hero media, metric-matched swap web fonts, scheduler.yield() long-task chunking, aspect-ratio layout reservation, and off-critical-path analytics. | `core-web-vitals` `lcp` `inp` `cls` | [Web](https://makpromak.github.io/skills/core-web-vitals-lcp-inp/) · ~1910 tok |
| **[geo-llms-txt-ai-search](skills/04-seo-geo-growth/geo-llms-txt-ai-search/SKILL.md)** | Optimize sites and docs for 2026 Generative Engine Optimization (GEO) across ChatGPT Search, Perplexity, Claude, and Google AI Overviews using llms.txt, llms-full.txt, Accept text/markdown negotiation, AI crawler robots.txt, and verifiable fact tables. | `geo` `llms-txt` `ai-search` `perplexity` | [Web](https://makpromak.github.io/skills/geo-llms-txt-ai-search/) · ~2248 tok |
| **[high-converting-saas-landing](skills/04-seo-geo-growth/high-converting-saas-landing/SKILL.md)** | Build high-converting developer tool and B2B SaaS landing pages with above-the-fold working proof, copyable 1-line CLI/SDK snippets, specific quantified claims, objection-killing comparison matrices, and zero-CLS keyboard-accessible CTAs. | `saas-landing` `conversion-rate` `devtool-marketing` `copywriting` | [Web](https://makpromak.github.io/skills/high-converting-saas-landing/) · ~2634 tok |
| **[og-social-cards-metadata](skills/04-seo-geo-growth/og-social-cards-metadata/SKILL.md)** | Ship high-CTR 1200x630 OpenGraph and X summary_large_image unfurls across Telegram, Slack, Discord, LinkedIn, and iMessage using absolute HTTPS image URLs, fast cached Edge ImageResponse Satori cards, and bot user-agent verification. | `opengraph` `social-cards` `twitter-cards` `satori` | [Web](https://makpromak.github.io/skills/og-social-cards-metadata/) · ~2053 tok |
| **[technical-seo-jsonld-schema](skills/04-seo-geo-growth/technical-seo-jsonld-schema/SKILL.md)** | Implement lossless technical SEO with unified @graph JSON-LD structured data, stable @id entity cross-references, XSS-safe SSR serialization, self-referencing canonicals, bidirectional x-default hreflang, and truthful XML sitemap lastmod hygiene. | `technical-seo` `json-ld` `schema-org` `structured-data` | [Web](https://makpromak.github.io/skills/technical-seo-jsonld-schema/) · ~2095 tok |

### `05-backend-api-data` — Postgres, Supabase RLS, FastAPI, ORMs & Queues
> Zero-downtime Postgres indexing, Supabase RLS initPlan speedups, async FastAPI v2, Prisma/Drizzle N+1 elimination, and idempotent BullMQ workers.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[fastapi-async-production](skills/05-backend-api-data/fastapi-async-production/SKILL.md)** | Build high-concurrency FastAPI and Pydantic v2 backends without event-loop stalls, connection leaks, or loose payload parsing. Use when writing async Python APIs, managing httpx/asyncpg pools via lifespan, or standardizing RFC 9457 errors. | `fastapi` `python` `pydantic-v2` `asyncio` | [Web](https://makpromak.github.io/skills/fastapi-async-production/) · ~2223 tok |
| **[postgres-schema-indexing](skills/05-backend-api-data/postgres-schema-indexing/SKILL.md)** | Design high-throughput PostgreSQL 16/17 schemas, composite B-Tree/GIN/partial/covering indexes, and zero-downtime migrations. Use when writing SQL schemas, tuning slow queries, indexing foreign keys, or preventing table locks. | `postgresql` `sql` `indexing` `migrations` | [Web](https://makpromak.github.io/skills/postgres-schema-indexing/) · ~1913 tok |
| **[prisma-drizzle-query-tuning](skills/05-backend-api-data/prisma-drizzle-query-tuning/SKILL.md)** | Eliminate N+1 loops, wide SELECT * hydration, slow OFFSET pagination, transaction lock contention, and serverless pool exhaustion in Prisma and Drizzle ORM. Use when writing TypeScript database queries or scaling pooled Postgres. | `prisma` `drizzle-orm` `typescript` `postgresql` | [Web](https://makpromak.github.io/skills/prisma-drizzle-query-tuning/) · ~1944 tok |
| **[redis-bullmq-idempotent-workers](skills/05-backend-api-data/redis-bullmq-idempotent-workers/SKILL.md)** | Engineer crash-safe, at-least-once background job queues with Redis, BullMQ, and Celery. Use when processing async webhooks, emails, billing tasks, distributed locks, exponential backoff retries, or graceful container shutdowns. | `redis` `bullmq` `queues` `idempotency` | [Web](https://makpromak.github.io/skills/redis-bullmq-idempotent-workers/) · ~2113 tok |
| **[supabase-rls-auth-architect](skills/05-backend-api-data/supabase-rls-auth-architect/SKILL.md)** | Architect high-performance Supabase Row-Level Security (RLS) policies, hardened SECURITY DEFINER helpers, and SSR cookie authentication. Use when configuring Supabase tables, fixing slow RLS policies, or wiring Next.js SSR auth. | `supabase` `rls` `postgresql` `authentication` | [Web](https://makpromak.github.io/skills/supabase-rls-auth-architect/) · ~2135 tok |

### `06-security-auth-payments` — Agent Security, Passkeys/OAuth, Stripe & OWASP
> SKILL.md/MCP injection auditing, Passkeys & session auth, idempotent Stripe webhooks, SSRF-safe rate-limited APIs, and secret supply-chain hygiene.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[ai-agent-mcp-security-audit](skills/06-security-auth-payments/ai-agent-mcp-security-audit/SKILL.md)** | Audit AI coding agents, SKILL.md/CLAUDE.md/.mdc rule files, and MCP server configs against hidden Unicode prompt injection, unpinned npx packages, overly broad filesystem roots, Docker Sandbox proxy leaks, and CI SARIF violations. | `ai-security` `mcp` `prompt-injection` `supply-chain` | [Web](https://makpromak.github.io/skills/ai-agent-mcp-security-audit/) · ~1852 tok |
| **[oauth2-passkeys-session-auth](skills/06-security-auth-payments/oauth2-passkeys-session-auth/SKILL.md)** | Implement production WebAuthn Passkeys, OAuth 2.1 PKCE flows, opaque HttpOnly database/Redis sessions, refresh-token family rotation, and Origin CSRF checks with Better Auth or Auth.js. Use when building login, sessions, or token refresh. | `authentication` `oauth2` `pkce` `passkeys` | [Web](https://makpromak.github.io/skills/oauth2-passkeys-session-auth/) · ~2002 tok |
| **[owasp-api-rate-limiting](skills/06-security-auth-payments/owasp-api-rate-limiting/SKILL.md)** | Harden public HTTP APIs against abuse, SSRF, DNS rebinding, mass assignment, and permissive CORS. Use when adding Redis sliding-window rate limits, fetching user-supplied URLs, validating DTOs, or setting CSP nonces. | `owasp` `rate-limiting` `ssrf` `api-security` | [Web](https://makpromak.github.io/skills/owasp-api-rate-limiting/) · ~2148 tok |
| **[secrets-env-supply-chain](skills/06-security-auth-payments/secrets-env-supply-chain/SKILL.md)** | Eliminate secret leaks, misconfigured environment variables, static CI cloud keys, and npm/PyPI supply-chain attacks. Use when wiring Zod/Pydantic startup env validation, separating client/server env modules, configuring OIDC, or locking dependencies. | `secrets` `environment-variables` `supply-chain` `oidc` | [Web](https://makpromak.github.io/skills/secrets-env-supply-chain/) · ~1881 tok |
| **[stripe-webhooks-idempotent-billing](skills/06-security-auth-payments/stripe-webhooks-idempotent-billing/SKILL.md)** | Build bulletproof Stripe Checkout, Subscriptions, and webhook consumers with raw-body signature verification, atomic event_id deduplication, out-of-order state reconciliation, and server-side price entitlements. | `stripe` `webhooks` `billing` `subscriptions` | [Web](https://makpromak.github.io/skills/stripe-webhooks-idempotent-billing/) · ~2463 tok |

### `07-testing-qa-debugging` — Playwright E2E, Vitest, WCAG A11y & Profiling
> Flake-free Playwright tests, Zod/OpenAPI contract suites, WCAG 2.2 AA keyboard audits, 4-phase root-cause debugging, and V8 memory/CPU profiling.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[memory-leak-cpu-profiler](skills/07-testing-qa-debugging/memory-leak-cpu-profiler/SKILL.md)** | Diagnose Node.js and browser memory leaks and CPU event-loop stalls using 3-snapshot heap diffs, listener and cache lifecycle audits, detached DOM inspection, and V8 --cpu-prof flamegraph analysis. | `memory-leak` `profiling` `nodejs` `v8-heap` | [Web](https://makpromak.github.io/skills/memory-leak-cpu-profiler/) · ~2304 tok |
| **[playwright-e2e-flake-free](skills/07-testing-qa-debugging/playwright-e2e-flake-free/SKILL.md)** | Write zero-flake Playwright E2E tests using accessible role/label locators, web-first auto-retrying assertions, shared storageState auth projects, per-worker data isolation, and CI trace artifacts. | `playwright` `e2e-testing` `flaky-tests` `qa-automation` | [Web](https://makpromak.github.io/skills/playwright-e2e-flake-free/) · ~2082 tok |
| **[root-cause-systematic-debugger](skills/07-testing-qa-debugging/root-cause-systematic-debugger/SKILL.md)** | Execute a strict 4-phase scientific debugging protocol: deterministic reproduction, data-flow and git-bisect fault isolation, single-hypothesis verification, and test-first root-cause fixes without shotgun patching. | `debugging` `root-cause-analysis` `git-bisect` `regression-testing` | [Web](https://makpromak.github.io/skills/root-cause-systematic-debugger/) · ~1983 tok |
| **[vitest-contract-testing](skills/07-testing-qa-debugging/vitest-contract-testing/SKILL.md)** | Build high-signal Vitest and pytest unit and API contract suites with shared Zod/OpenAPI boundary schemas, transactional Postgres rollback fixtures, deterministic fake timers, and error-branch coverage. | `vitest` `contract-testing` `zod` `openapi` | [Web](https://makpromak.github.io/skills/vitest-contract-testing/) · ~2126 tok |
| **[wcag-a11y-keyboard-audit](skills/07-testing-qa-debugging/wcag-a11y-keyboard-audit/SKILL.md)** | Enforce WCAG 2.2 AA accessibility across web UIs: semantic controls, modal focus trapping and restoration, roving tabindex widgets, polite aria-live announcements, contrast/target sizing, and axe-core CI gates. | `accessibility` `wcag-2-2` `a11y` `aria` | [Web](https://makpromak.github.io/skills/wcag-a11y-keyboard-audit/) · ~2361 tok |

### `08-devops-cloud-containers` — Docker, GitHub Actions, Cloudflare, VPS & OTel
> Distroless multi-stage Dockerfiles, SHA-pinned GitHub Actions security, Cloudflare Workers/D1/R2, zero-downtime Caddy VPS, and OpenTelemetry tracing.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[cloudflare-workers-edge-stack](skills/08-devops-cloud-containers/cloudflare-workers-edge-stack/SKILL.md)** | Architect resilient Cloudflare Workers, D1, KV, R2, and Durable Objects: stream bodies under the 128MB isolate limit, offload telemetry via ctx.waitUntil, ban mutable module globals, batch D1 queries, and coordinate state. | `cloudflare-workers` `edge-computing` `d1-sqlite` `durable-objects` | [Web](https://makpromak.github.io/skills/cloudflare-workers-edge-stack/) · ~2270 tok |
| **[docker-multistage-hardening](skills/08-devops-cloud-containers/docker-multistage-hardening/SKILL.md)** | Author hardened multi-stage Dockerfiles with BuildKit dependency cache mounts, slim or distroless runtime images under 80MB, non-root UID 10001 execution, tini + exec-form SIGTERM handling, and strict .dockerignore. | `docker` `containers` `devsecops` `buildkit` | [Web](https://makpromak.github.io/skills/docker-multistage-hardening/) · ~1971 tok |
| **[github-actions-cicd-security](skills/08-devops-cloud-containers/github-actions-cicd-security/SKILL.md)** | Harden and accelerate GitHub Actions CI/CD pipelines with 40-char SHA action pinning, least-privilege permissions, env-bound untrusted input against RCE injection, safe PR triggers, concurrency cancellation, and OIDC. | `github-actions` `ci-cd` `supply-chain-security` `devsecops` | [Web](https://makpromak.github.io/skills/github-actions-cicd-security/) · ~1914 tok |
| **[opentelemetry-structured-observability](skills/08-devops-cloud-containers/opentelemetry-structured-observability/SKILL.md)** | Instrument production services with OpenTelemetry traces, W3C traceparent context propagation across HTTP and queues, PII-redacted JSON logs correlated by trace_id, bounded-cardinality metrics, and SLO burn-rate alerts. | `opentelemetry` `observability` `structured-logging` `prometheus` | [Web](https://makpromak.github.io/skills/opentelemetry-structured-observability/) · ~2310 tok |
| **[vps-caddy-systemd-zero-downtime](skills/08-devops-cloud-containers/vps-caddy-systemd-zero-downtime/SKILL.md)** | Deploy zero-downtime self-hosted Linux services on $5-$20 VPS instances using Caddy 2 automatic HTTPS and active health checks, hardened systemd units, atomic symlink releases, UFW/SSH lockdown, and verified Restic backups. | `vps` `caddy` `systemd` `linux-hardening` | [Web](https://makpromak.github.io/skills/vps-caddy-systemd-zero-downtime/) · ~2044 tok |

### `09-media-video-graphics` — Remotion 4, FFmpeg GPU, Three.js, SVG & CDP
> Zero-flash Remotion 4 programmatic video, Apple Silicon VideoToolbox + -14 LUFS audio, 60fps Three.js/R3F, precision SVG/Canvas charts, and Chrome CDP harvesting.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[ffmpeg-videotoolbox-audio-lufs](skills/09-media-video-graphics/ffmpeg-videotoolbox-audio-lufs/SKILL.md)** | Use when encoding video, mastering audio, or orchestrating FFmpeg and Remotion renders on Apple Silicon. Enforces h264_videotoolbox hardware flags, live CPU/GPU concurrency scaling, 2-pass linear -14 LUFS loudnorm, and 40ms qsin micro-fades. | `ffmpeg` `videotoolbox` `apple-silicon` `ebu-r128` | [Web](https://makpromak.github.io/skills/ffmpeg-videotoolbox-audio-lufs/) · ~1931 tok |
| **[headless-chrome-cdp-extraction](skills/09-media-video-graphics/headless-chrome-cdp-extraction/SKILL.md)** | Use when capturing pixel-accurate headless Chrome or Playwright CDP screenshots, DOM bounding boxes, or structured web data. Enforces zoomed media box projection, font/network readiness gates, non-destructive banner hiding, and polite concurrency. | `playwright` `chrome-cdp` `headless-browser` `visual-harvesting` | [Web](https://makpromak.github.io/skills/headless-chrome-cdp-extraction/) · ~2048 tok |
| **[remotion-programmatic-video](skills/09-media-video-graphics/remotion-programmatic-video/SKILL.md)** | Use when building or debugging Remotion 4 programmatic React videos. Enforces frame-deterministic spring/interpolate motion, zero-flash sequence cuts, safe frame-0 GPU clipPaths, smart KPI odometers, and seam-frame QA. | `remotion` `programmatic-video` `react-video` `motion-graphics` | [Web](https://makpromak.github.io/skills/remotion-programmatic-video/) · ~1999 tok |
| **[svg-canvas-dataviz-engineering](skills/09-media-video-graphics/svg-canvas-dataviz-engineering/SKILL.md)** | Use when building SVG or HTML5 Canvas charts, interactive dashboards, or animated infographics. Enforces HiDPI devicePixelRatio canvas scaling, ResizeObserver responsiveness, pathLength=1 choreography, tabular-nums axes, clamped tooltips, and WCAG fallbacks. | `dataviz` `svg` `html5-canvas` `charts` | [Web](https://makpromak.github.io/skills/svg-canvas-dataviz-engineering/) · ~2111 tok |
| **[threejs-r3f-shader-perf](skills/09-media-video-graphics/threejs-r3f-shader-perf/SKILL.md)** | Use when building Three.js, React Three Fiber (@react-three/fiber), or custom GLSL shader scenes. Enforces zero-React-re-render useFrame mutations, InstancedMesh batching, DPR clamping, explicit VRAM disposal, and anti-aliased shaders. | `threejs` `react-three-fiber` `webgl` `glsl-shaders` | [Web](https://makpromak.github.io/skills/threejs-r3f-shader-perf/) · ~1976 tok |

### `10-architecture-dx-oss` — Strict TypeScript, Python uv, CLIs, Monorepos & OSS SEO
> TypeScript 5.7+ branded types, modern Python uv/ruff, beloved zero-dep Node CLIs, pnpm + Turborepo graphs, and high-ranking GitHub OSS launches.

| Skill Slug | What It Solves & When Agents Trigger It | Key Tags | Docs & Budget |
| :--- | :--- | :--- | :--- |
| **[monorepo-turborepo-pnpm](skills/10-architecture-dx-oss/monorepo-turborepo-pnpm/SKILL.md)** | Use when architecting or scaling TypeScript monorepos with pnpm workspaces and Turborepo. Enforces strict package.json exports boundaries, JIT vs compiled package patterns, env-safe turbo.json cache hashing, affected-only CI, and Changesets. | `monorepo` `turborepo` `pnpm` `workspaces` | [Web](https://makpromak.github.io/skills/monorepo-turborepo-pnpm/) · ~1561 tok |
| **[open-source-github-seo-launch](skills/10-architecture-dx-oss/open-source-github-seo-launch/SKILL.md)** | Use when launching, documenting, or optimizing open-source GitHub repositories for GitHub Search, Google SEO, and AI-agent GEO discovery. Enforces keyword-frontloaded metadata, 20/20 GitHub topics, 60-second quickstarts, llms.txt, and clean releases. | `open-source` `github-seo` `geo` `developer-marketing` | [Web](https://makpromak.github.io/skills/open-source-github-seo-launch/) · ~1906 tok |
| **[python-uv-ruff-modern-stack](skills/10-architecture-dx-oss/python-uv-ruff-modern-stack/SKILL.md)** | Use when creating, packaging, or modernizing Python 3.12+ services, scripts, or libraries. Enforces uv lockfiles, PEP 723 inline script dependencies, ruff lint/format rules, strict pyright/mypy typing, slots dataclasses, and safe pathlib I/O. | `python` `uv` `ruff` `pep-723` | [Web](https://makpromak.github.io/skills/python-uv-ruff-modern-stack/) · ~1672 tok |
| **[typescript-strict-architecture](skills/10-architecture-dx-oss/typescript-strict-architecture/SKILL.md)** | Use when designing or refactoring TypeScript 5.7+ codebases. Enforces noUncheckedIndexedAccess, exactOptionalPropertyTypes, verbatimModuleSyntax, exhaustive discriminated unions, zero-cost branded IDs, satisfies configs, and unknown boundary parsing. | `typescript` `strict-typing` `branded-types` `discriminated-unions` | [Web](https://makpromak.github.io/skills/typescript-strict-architecture/) · ~1650 tok |
| **[zero-dep-cli-tool-design](skills/10-architecture-dx-oss/zero-dep-cli-tool-design/SKILL.md)** | Use when building fast (<50ms cold start) Node.js 20+ developer CLI tools. Enforces zero runtime dependencies, native util.parseArgs, NO_COLOR/TTY discipline, stdout-only JSON/SARIF payloads, stderr logging, and semantic POSIX exit codes. | `cli` `nodejs` `developer-experience` `zero-dependency` | [Web](https://makpromak.github.io/skills/zero-dep-cli-tool-design/) · ~2027 tok |


---

## Companion Open-Source Tools by Makariy Ivonchik

- **[agent-doctor](https://github.com/makpromak/agent-doctor)** — Zero-dependency security & health CLI + MCP server (catches leaked `.env` keys, unpinned `npx` MCP rug-pulls, poisoned `SKILL.md` prompt injections & Docker `CVE-2026-136998`; exports SARIF 2.1.0).
- **[remotion-agent-factory](https://github.com/makpromak/remotion-agent-factory)** — Open-source JSON-to-Video Remotion 4 motion graphics core (`E12` zero-flash seam validator, Chrome CDP DOM callouts & Apple Silicon VideoToolbox auto-turbo).
- **[telegram-ai-agent-starter](https://github.com/makpromak/telegram-ai-agent-starter)** — Telegram Dictator macOS preflight checker, MCP configs & `$0` Telegram Serverless (`tgcloud`) starter kit.

**Watch Production Walkthroughs & Benchmarks:**
- **YouTube:** [https://www.youtube.com/@MakaryProAI](https://www.youtube.com/@MakaryProAI)
- **Telegram:** [https://t.me/MAKARYYOUTUBE](https://t.me/MAKARYYOUTUBE)

## License

MIT © 2026 Makariy Ivonchik (Makary Pro — AI Systems)
