# Human Writing Plugin for Claude Code

Packages the three lean skills (`human-writing`, `fiction-craft`, `longform-studio`) alongside the `--profile agent` MCP server (`uvx --from human-writing-skills human-writing-mcp --profile agent --root .`).

## Install

- **Skills only (no Python/MCP needed)**:
  ```bash
  npx skills add whh110112/human-writing-skills
  ```
- **Full Claude Code plugin (Skills + MCP server)**:
  Point Claude Code at `plugins/claude-code` (requires `uv` / `uvx` on PATH, or swap `.mcp.json` command to `python -m humanwriting.mcp_server --profile agent --root .` after `pip install human-writing-skills`).
