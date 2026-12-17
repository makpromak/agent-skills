# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :--- |
| `1.0.x` | Yes |

## Security Model & Guarantees

`@makpromak/agent-skills` is engineered with strict supply-chain and prompt-injection hygiene:
1. **Zero External npm Dependencies:** The CLI (`bin/agent-skills.mjs`), multi-agent compiler (`src/compiler.mjs`), stack detector (`src/recommender.mjs`), and stdio MCP server (`src/mcp.mjs`) use **only built-in Node.js 20+ standard library modules**.
2. **Automated Prompt-Injection & Smuggling Audits:** Every `SKILL.md` in `skills/` is scanned against `src/validator.mjs` and [`@makpromak/agent-doctor`](https://github.com/makpromak/agent-doctor) (`SKL01-SKL06`) to guarantee zero hidden zero-width Unicode characters, zero system-prompt override payloads, and zero leaked credentials.
3. **SHA-256 Registry Integrity:** `registry/skills.json` publishes the SHA-256 digest of every `SKILL.md` file.

## Reporting a Vulnerability

If you discover a security issue, prompt-injection vector, or CLI path-traversal bug:
- Open a private security advisory on GitHub (`Security -> Report a vulnerability`) at **https://github.com/makpromak/agent-skills/security/advisories/new**, or
- Contact **Makariy Ivonchik** directly via **[https://t.me/MAKARYYOUTUBE](https://t.me/MAKARYYOUTUBE)**.

Please do not disclose unpatched vulnerabilities in public issues before a fix is released. We acknowledge reports within 48 hours.
