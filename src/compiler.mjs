import fs from 'node:fs';
import path from 'node:path';

export const SUPPORTED_TARGETS = ['claude', 'agents', 'cursor', 'windsurf', 'copilot', 'all'];

export function compileForTarget(skill, target) {
  switch (target) {
    case 'claude':
      return {
        relOutPath: `.claude/skills/${skill.slug}/SKILL.md`,
        content: skill.raw,
      };
    case 'agents':
    case 'codex':
    case 'antigravity':
    case 'gemini':
      return {
        relOutPath: `.agents/skills/${skill.slug}/SKILL.md`,
        content: skill.raw,
      };
    case 'cursor': {
      const globsStr = (skill.globs && skill.globs.length ? skill.globs : ['**/*']).join(', ');
      const mdc = [
        '---',
        `description: ${JSON.stringify(skill.description)}`,
        `globs: ${globsStr}`,
        'alwaysApply: false',
        '---',
        '',
        skill.body.trimStart(),
      ].join('\n');
      return {
        relOutPath: `.cursor/rules/${skill.slug}.mdc`,
        content: mdc,
      };
    }
    case 'windsurf':
      return {
        relOutPath: `.windsurf/rules/${skill.slug}.md`,
        content: skill.raw,
      };
    case 'copilot': {
      const applyTo = (skill.globs && skill.globs.length ? skill.globs : ['**']).join(',');
      const md = [
        '---',
        `applyTo: ${JSON.stringify(applyTo)}`,
        '---',
        '',
        skill.body.trimStart(),
      ].join('\n');
      return {
        relOutPath: `.github/instructions/${skill.slug}.instructions.md`,
        content: md,
      };
    }
    default:
      throw new Error(`Unsupported target "${target}". Expected one of: ${SUPPORTED_TARGETS.join(', ')}`);
  }
}

export function installSkills({ skillsToInstall, target = 'all', cwd = process.cwd() }) {
  const targets =
    target === 'all'
      ? ['claude', 'agents', 'cursor']
      : [target === 'codex' || target === 'antigravity' || target === 'gemini' ? 'agents' : target];

  const written = [];
  for (const skill of skillsToInstall) {
    for (const t of targets) {
      const { relOutPath, content } = compileForTarget(skill, t);
      const absOut = path.join(cwd, relOutPath);
      fs.mkdirSync(path.dirname(absOut), { recursive: true });
      fs.writeFileSync(absOut, content, 'utf8');
      written.push({ slug: skill.slug, target: t, path: relOutPath });
    }
  }
  return written;
}
