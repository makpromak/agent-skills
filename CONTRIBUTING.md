# Contributing to `@makpromak/agent-skills`

Thank you for helping raise the engineering bar for AI coding agents! Every playbook in this repository must outperform default LLM weights with concrete, non-obvious production rules.

## Quality Bar (12-Gate Validator)

We reject thin 15-line "be an expert developer" prompts. Before opening a Pull Request for a new or updated `SKILL.md`, ensure it passes every automated gate:

1. **Exact YAML Frontmatter:** `name` (matching folder slug), `description` (`75..320` chars, trigger-oriented), `version`, `category`, `tags` (`>= 4`), and `globs` (`>= 1`).
2. **Required Sections:**
   - `## When to Activate`
   - `## Why Default LLM Output Fails` (real, specific LLM failure modes)
   - `## Production Patterns` (at least **2 complete fenced code blocks** with copy-pasteable production code)
   - `## Hard Rules (NEVER)`
   - `## Verification Gate` (runnable CLI / test verification commands)
3. **Density & Purity:** `80..240` lines, `>= 3,000` bytes, 100% pure English, zero unfinished markers, and zero `SKL01-SKL06` findings in [`agent-doctor`](https://github.com/makpromak/agent-doctor).

## Local Validation Workflow

```bash
# 1. Run the 12-gate skill validator
npm run validate

# 2. Rebuild registry/skills.json, llms.txt, llms-full.txt & README.md
npm run build:registry

# 3. Run the zero-dependency unit & MCP protocol test suite
npm test
```

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
