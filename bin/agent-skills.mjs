#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { CATEGORIES, STACK_PACKS, loadAllSkills, searchSkills } from '../src/catalog.mjs';
import { validateSkills } from '../src/validator.mjs';
import { recommendSkillsForProject } from '../src/recommender.mjs';
import { installSkills } from '../src/compiler.mjs';
import { startMcpStdioServer } from '../src/mcp.mjs';

const args = process.argv.slice(2);
if (args[0] === 'mcp' || args.includes('--mcp')) {
  startMcpStdioServer();
} else {
  runCli(args);
}

function runCli(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h', default: false },
      json: { type: 'boolean', default: false },
      'no-color': { type: 'boolean', default: false },
      target: { type: 'string', short: 't', default: 'all' },
      cwd: { type: 'string', default: process.cwd() },
      category: { type: 'string', short: 'c' },
      pack: { type: 'string', short: 'p' },
      all: { type: 'boolean', default: false },
      install: { type: 'boolean', default: false },
      'expected-count': { type: 'string' },
    },
  });

  const useColor = process.stdout.isTTY && !values['no-color'] && !process.env.NO_COLOR;
  const c = {
    cyan: (s) => (useColor ? `\x1b[36m${s}\x1b[0m` : s),
    green: (s) => (useColor ? `\x1b[32m${s}\x1b[0m` : s),
    yellow: (s) => (useColor ? `\x1b[33m${s}\x1b[0m` : s),
    red: (s) => (useColor ? `\x1b[31m${s}\x1b[0m` : s),
    bold: (s) => (useColor ? `\x1b[1m${s}\x1b[0m` : s),
    dim: (s) => (useColor ? `\x1b[2m${s}\x1b[0m` : s),
  };

  const cmd = positionals[0] || (values.help ? 'help' : 'list');
  if (values.help || cmd === 'help') {
    console.log(`${c.bold('@makpromak/agent-skills v1.0.0')} — 50 Production AI Coding Agent Skills + CLI + MCP Router

${c.bold('Usage:')}
  agent-skills list [--category <id>] [--json]
  agent-skills search "<query>" [--json]
  agent-skills packs [--json]
  agent-skills recommend [--cwd <dir>] [--install] [--target all|claude|agents|cursor|windsurf|copilot]
  agent-skills add <slug...> [--pack <pack-id>] [--all] [--target all|claude|agents|cursor|windsurf|copilot] [--cwd <dir>]
  agent-skills validate [--expected-count 50]
  agent-skills mcp
`);
    return;
  }

  const skills = loadAllSkills();

  if (cmd === 'list') {
    const filtered = values.category ? skills.filter((s) => s.category === values.category) : skills;
    if (values.json) {
      console.log(
        JSON.stringify(
          filtered.map(({ slug, title, category, description, tags, estTokens }) => ({
            slug,
            title,
            category,
            description,
            tags,
            estTokens,
          })),
          null,
          2
        )
      );
      return;
    }
    console.log(`\n${c.bold('AGENT SKILLS REGISTRY v1.0')} — ${c.cyan(`${filtered.length} production skills`)} across ${CATEGORIES.length} tracks\n`);
    for (const cat of CATEGORIES) {
      const group = filtered.filter((s) => s.category === cat.id);
      if (!group.length) continue;
      console.log(`${c.bold(c.cyan(`[${cat.id}] ${cat.title}`))} ${c.dim(`(${group.length})`)}`);
      for (const s of group) {
        console.log(`  ${c.green(s.slug.padEnd(36))} ${c.dim(`~${s.estTokens} tok`)}  ${s.description.slice(0, 88)}${s.description.length > 88 ? '...' : ''}`);
      }
      console.log('');
    }
    return;
  }

  if (cmd === 'packs') {
    if (values.json) {
      console.log(JSON.stringify(STACK_PACKS, null, 2));
      return;
    }
    console.log(`\n${c.bold('CURATED STACK PACKS')} (install with: ${c.cyan('agent-skills add --pack <pack-id>')})\n`);
    for (const [id, pack] of Object.entries(STACK_PACKS)) {
      console.log(`  ${c.green(id.padEnd(26))} ${c.bold(pack.title)} (${pack.skills.length} skills)`);
      console.log(`    ${c.dim(pack.description)}`);
      console.log(`    ${c.cyan(pack.skills.join(', '))}\n`);
    }
    return;
  }

  if (cmd === 'search') {
    const query = positionals.slice(1).join(' ');
    const results = searchSkills(skills, query, 12);
    if (values.json) {
      console.log(JSON.stringify(results.map(({ slug, title, category, description, matchScore }) => ({ slug, title, category, description, matchScore })), null, 2));
      return;
    }
    console.log(`\n${c.bold(`Search results for "${query}"`)} (${results.length} matches):\n`);
    for (const r of results) {
      console.log(`  ${c.green(r.slug.padEnd(36))} ${c.yellow(`[score ${r.matchScore}]`)} ${c.dim(r.category)}`);
      console.log(`    ${r.description}`);
    }
    console.log('');
    return;
  }

  if (cmd === 'recommend') {
    const report = recommendSkillsForProject(values.cwd, skills, 12);
    if (values.json && !values.install) {
      console.log(JSON.stringify(report, null, 2));
      return;
    }
    console.log(`\n${c.bold('AUTO-STACK SKILL RECOMMENDER')} — ${c.dim(report.cwd)}`);
    console.log(`  Detected signals: ${c.cyan(report.detectedSignals.join(', ') || 'generic workspace')}\n`);
    for (const item of report.recommended) {
      console.log(`  ${c.green(item.slug.padEnd(36))} ${c.dim(`(${item.reasons.join('; ')})`)}`);
    }
    if (values.install) {
      const bySlug = new Map(skills.map((s) => [s.slug, s]));
      const chosen = report.recommended.map((r) => bySlug.get(r.slug)).filter(Boolean);
      const written = installSkills({ skillsToInstall: chosen, target: values.target, cwd: values.cwd });
      console.log(`\n${c.green(`Installed ${chosen.length} recommended skills (${written.length} target files) into ${values.cwd}`)}`);
    } else {
      const slugs = report.recommended.slice(0, 6).map((r) => r.slug).join(' ');
      console.log(`\n  Install all recommended: ${c.cyan(`node bin/agent-skills.mjs recommend --cwd "${values.cwd}" --install`)}`);
      console.log(`  Or cherry-pick:          ${c.cyan(`node bin/agent-skills.mjs add ${slugs}`)}\n`);
    }
    return;
  }

  if (cmd === 'add' || cmd === 'install') {
    const requestedSlugs = new Set(positionals.slice(1));
    if (values.pack) {
      const pack = STACK_PACKS[values.pack];
      if (!pack) {
        console.error(c.red(`Unknown pack "${values.pack}". Run "agent-skills packs" to list available packs.`));
        process.exit(1);
      }
      for (const s of pack.skills) requestedSlugs.add(s);
    }
    const chosen = values.all ? skills : skills.filter((s) => requestedSlugs.has(s.slug));
    if (!chosen.length) {
      console.error(c.red('No matching skills specified. Pass skill slugs, --pack <id>, or --all.'));
      process.exit(1);
    }
    const missing = [...requestedSlugs].filter((slug) => !skills.some((s) => s.slug === slug));
    if (missing.length) {
      console.error(c.red(`Unknown skill slug(s): ${missing.join(', ')}`));
      process.exit(1);
    }
    const written = installSkills({ skillsToInstall: chosen, target: values.target, cwd: values.cwd });
    if (values.json) {
      console.log(JSON.stringify({ installedSkills: chosen.length, filesWritten: written.length, files: written }, null, 2));
      return;
    }
    console.log(`${c.green('SUCCESS:')} Installed ${c.bold(String(chosen.length))} skills (${written.length} files, target=${values.target}) into ${values.cwd}`);
    for (const w of written.slice(0, 18)) {
      console.log(`  + ${w.path}`);
    }
    if (written.length > 18) console.log(`  ... and ${written.length - 18} more files`);
    return;
  }

  if (cmd === 'validate') {
    const expectedCount = values['expected-count'] !== undefined ? Number(values['expected-count']) : 50;
    const res = validateSkills(undefined, { expectedCount: Number.isNaN(expectedCount) ? null : expectedCount });
    if (values.json) {
      console.log(JSON.stringify(res, null, 2));
    } else {
      console.log(
        `${res.ok ? c.green('PASS') : c.red('FAIL')} — Validated ${res.skillCount} skills across ${res.categoryCount} categories (~${res.totalTokensEst.toLocaleString()} total tokens, ${res.errors.length} errors, ${res.warnings.length} warnings)`
      );
      for (const e of res.errors) console.error(`  ${c.red('ERROR:')} ${e}`);
      for (const w of res.warnings) console.warn(`  ${c.yellow('WARN:')}  ${w}`);
    }
    if (!res.ok) process.exit(1);
    return;
  }

  console.error(c.red(`Unknown command "${cmd}". Run "agent-skills --help".`));
  process.exit(1);
}
