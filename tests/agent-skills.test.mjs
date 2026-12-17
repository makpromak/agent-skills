import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { CATEGORIES, STACK_PACKS, loadAllSkills, searchSkills } from '../src/catalog.mjs';
import { validateSkills } from '../src/validator.mjs';
import { recommendSkillsForProject } from '../src/recommender.mjs';
import { installSkills } from '../src/compiler.mjs';
import { handleMcpRequest } from '../src/mcp.mjs';

test('all 50 production skills pass the 12-gate validator with 0 errors and 10 categories', () => {
  const res = validateSkills(undefined, { expectedCount: 50 });
  assert.equal(res.errors.length, 0, `Validator errors:\n${res.errors.join('\n')}`);
  assert.equal(res.skillCount, 50);
  assert.equal(res.categoryCount, 10);
  assert.ok(res.totalTokensEst > 40000, 'Expected dense engineering content across 50 skills');
});

test('every stack pack references valid existing skill slugs', () => {
  const skills = loadAllSkills();
  const slugs = new Set(skills.map((s) => s.slug));
  assert.equal(CATEGORIES.length, 10);
  for (const [packId, pack] of Object.entries(STACK_PACKS)) {
    assert.ok(pack.skills.length >= 5, `Pack ${packId} should contain >= 5 skills`);
    for (const s of pack.skills) {
      assert.ok(slugs.has(s), `Pack "${packId}" references missing skill "${s}"`);
    }
  }
});

test('ranked search returns top-relevant skill for developer & GEO queries', () => {
  const skills = loadAllSkills();
  const cases = [
    ['supabase rls auth', 'supabase-rls-auth-architect'],
    ['llms.txt geo ai search', 'geo-llms-txt-ai-search'],
    ['stripe webhook idempotent', 'stripe-webhooks-idempotent-billing'],
    ['remotion video', 'remotion-programmatic-video'],
    ['nextjs 15 app router', 'nextjs-15-app-router'],
    ['playwright e2e', 'playwright-e2e-flake-free'],
    ['mcp server', 'mcp-server-architect'],
  ];
  for (const [q, expectedSlug] of cases) {
    const hits = searchSkills(skills, q, 5);
    assert.ok(hits.length > 0, `No search results for "${q}"`);
    assert.equal(hits[0].slug, expectedSlug, `Expected "${expectedSlug}" first for "${q}", got "${hits[0].slug}"`);
  }
});

test('auto-stack recommender detects Next.js + Supabase + Stripe + Playwright & Python FastAPI stacks', () => {
  const skills = loadAllSkills();
  const tmpNext = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-next-'));
  const tmpPy = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-py-'));

  try {
    fs.writeFileSync(
      path.join(tmpNext, 'package.json'),
      JSON.stringify({
        dependencies: { next: '15.2.0', react: '19.0.0', '@supabase/supabase-js': '^2.48.0', stripe: '^17.0.0', tailwindcss: '^4.0.0' },
        devDependencies: { '@playwright/test': '^1.50.0', typescript: '^5.7.0' },
      })
    );
    const nextRec = recommendSkillsForProject(tmpNext, skills, 15);
    const nextSlugs = new Set(nextRec.recommended.map((r) => r.slug));
    for (const expected of ['nextjs-15-app-router', 'supabase-rls-auth-architect', 'stripe-webhooks-idempotent-billing', 'playwright-e2e-flake-free', 'geo-llms-txt-ai-search']) {
      assert.ok(nextSlugs.has(expected), `Expected recommender to include ${expected}`);
    }

    fs.writeFileSync(path.join(tmpPy, 'pyproject.toml'), '[project]\ndependencies = ["fastapi", "pydantic", "pgvector", "openai"]\n');
    fs.writeFileSync(path.join(tmpPy, 'Dockerfile'), 'FROM python:3.12-slim\n');
    const pyRec = recommendSkillsForProject(tmpPy, skills, 15);
    const pySlugs = new Set(pyRec.recommended.map((r) => r.slug));
    for (const expected of ['python-uv-ruff-modern-stack', 'fastapi-async-production', 'hybrid-rag-pgvector', 'docker-multistage-hardening']) {
      assert.ok(pySlugs.has(expected), `Expected Python recommender to include ${expected}`);
    }
  } finally {
    fs.rmSync(tmpNext, { recursive: true, force: true });
    fs.rmSync(tmpPy, { recursive: true, force: true });
  }
});

test('multi-agent compiler writes Claude, Agents/Codex/Antigravity, Cursor .mdc, Windsurf & Copilot formats', () => {
  const skills = loadAllSkills();
  const sample = skills.slice(0, 2);
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-install-'));

  try {
    const writtenAll = installSkills({ skillsToInstall: sample, target: 'all', cwd: tmpOut });
    assert.equal(writtenAll.length, 6); // 2 skills x 3 default targets (claude, agents, cursor)

    const mdcPath = path.join(tmpOut, `.cursor/rules/${sample[0].slug}.mdc`);
    assert.ok(fs.existsSync(mdcPath));
    const mdcText = fs.readFileSync(mdcPath, 'utf8');
    assert.match(mdcText, /alwaysApply: false/);
    assert.match(mdcText, /globs:/);

    installSkills({ skillsToInstall: [sample[0]], target: 'copilot', cwd: tmpOut });
    const copilotPath = path.join(tmpOut, `.github/instructions/${sample[0].slug}.instructions.md`);
    assert.ok(fs.existsSync(copilotPath));
    assert.match(fs.readFileSync(copilotPath, 'utf8'), /applyTo:/);
  } finally {
    fs.rmSync(tmpOut, { recursive: true, force: true });
  }
});

test('JSON-RPC 2.0 MCP server handles initialize, tools/list, search_skills and get_skill', () => {
  const skills = loadAllSkills();
  const initRes = handleMcpRequest({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }, skills);
  assert.equal(initRes.result.serverInfo.name, '@makpromak/agent-skills');

  const listRes = handleMcpRequest({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, skills);
  assert.equal(listRes.result.tools.length, 4);

  const searchRes = handleMcpRequest(
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'search_skills', arguments: { query: 'supabase rls', limit: 3 } } },
    skills
  );
  const parsed = JSON.parse(searchRes.result.content[0].text);
  assert.equal(parsed.results[0].slug, 'supabase-rls-auth-architect');

  const getRes = handleMcpRequest(
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_skill', arguments: { slug: 'geo-llms-txt-ai-search' } } },
    skills
  );
  assert.match(getRes.result.content[0].text, /## Verification Gate/);
});
