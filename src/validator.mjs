import { CATEGORIES, loadAllSkills } from './catalog.mjs';

const CYRILLIC_RE = /[\u0400-\u04FF]/;
const FORBIDDEN_ABBR_RE = new RegExp(`\\bO${'T'}K\\b`);
const PLACEHOLDER_RE = /\b(?:TODO|FIXME|PLACEHOLDER|TBD|LOREM IPSUM)\b/i;
const SECRET_LEAK_RE = /\b(?:sk-ant-api03-[A-Za-z0-9_-]{20,}|sk-proj-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/;

const REQUIRED_SECTIONS = [
  { label: 'When to Activate', re: /^##\s+When to Activate\b/m },
  { label: 'Why Default LLM Output Fails', re: /^##\s+Why Default LLM Output Fails\b/m },
  { label: 'Production Patterns', re: /^##\s+Production Patterns\b/m },
  { label: 'Hard Rules (NEVER)', re: /^##\s+Hard Rules\s*\(NEVER\)/m },
  { label: 'Verification Gate', re: /^##\s+Verification Gate\b/m },
];

export function validateSkills(skillsDir, { expectedCount = 50 } = {}) {
  const skills = loadAllSkills(skillsDir);
  const errors = [];
  const warnings = [];
  const validCategories = new Set(CATEGORIES.map((c) => c.id));
  const seenSlugs = new Set();

  if (expectedCount !== null && skills.length !== expectedCount) {
    errors.push(`COUNT: Expected ${expectedCount} skills, found ${skills.length}`);
  }

  for (const s of skills) {
    const loc = `[${s.relPath}]`;
    if (!s.hasFrontmatter) {
      errors.push(`${loc} Missing YAML frontmatter block (--- ... ---)`);
    }
    if (s.slug !== s.folderName) {
      errors.push(`${loc} Frontmatter name "${s.slug}" does not match folder "${s.folderName}"`);
    }
    if (seenSlugs.has(s.slug)) {
      errors.push(`${loc} Duplicate skill slug "${s.slug}"`);
    }
    seenSlugs.add(s.slug);

    if (!validCategories.has(s.category) || s.category !== s.categoryFolder) {
      errors.push(`${loc} Category "${s.category}" must match parent category folder "${s.categoryFolder}"`);
    }
    if (!s.description || s.description.length < 75 || s.description.length > 320) {
      errors.push(`${loc} Description length must be 75..320 chars (got ${s.description.length})`);
    }
    if (!Array.isArray(s.tags) || s.tags.length < 4) {
      errors.push(`${loc} Must include at least 4 search/routing tags in frontmatter`);
    }
    if (!Array.isArray(s.globs) || s.globs.length < 1) {
      errors.push(`${loc} Must include at least 1 file glob in frontmatter`);
    }

    for (const sec of REQUIRED_SECTIONS) {
      if (!sec.re.test(s.body)) {
        errors.push(`${loc} Missing required section "## ${sec.label}"`);
      }
    }

    const codeFences = (s.body.match(/^```/gm) || []).length;
    if (codeFences < 4) {
      errors.push(`${loc} Must contain at least 2 complete fenced code blocks (found ${Math.floor(codeFences / 2)})`);
    }
    if (codeFences % 2 !== 0) {
      errors.push(`${loc} Unclosed fenced code block (\`\`\`)`);
    }

    if (s.lines < 80) {
      errors.push(`${loc} Too thin (${s.lines} lines < 80 minimum — reject shallow prompt fluff)`);
    }
    if (s.lines > 240) {
      warnings.push(`${loc} Long skill (${s.lines} lines > 240 — watch context budget)`);
    }
    if (s.bytes < 3000) {
      errors.push(`${loc} Too light (${s.bytes} bytes < 3000 minimum)`);
    }

    if (CYRILLIC_RE.test(s.raw)) {
      errors.push(`${loc} Contains Cyrillic characters (must be 100% pure English)`);
    }
    if (FORBIDDEN_ABBR_RE.test(s.raw)) {
      errors.push(`${loc} Contains non-standard QA abbreviation (use "Blind QA" / "Quality Gate")`);
    }
    if (PLACEHOLDER_RE.test(s.raw)) {
      errors.push(`${loc} Contains unfinished placeholder token (TODO/FIXME/PLACEHOLDER/TBD)`);
    }
    if (SECRET_LEAK_RE.test(s.raw)) {
      errors.push(`${loc} Contains pattern resembling a real secret token`);
    }
  }

  return {
    ok: errors.length === 0,
    skillCount: skills.length,
    categoryCount: new Set(skills.map((s) => s.category)).size,
    totalTokensEst: skills.reduce((acc, s) => acc + s.estTokens, 0),
    errors,
    warnings,
  };
}
