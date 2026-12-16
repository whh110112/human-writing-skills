# Human Writing for OpenCode

Use either **Skills only** (`npx skills add`) or the **standalone MCP plugin** (`opencode.json`). You do not need to install both: the MCP server includes `get_writing_guide`, `lint_text`, `check_narrative_anchors`, fidelity checks, long-form task queues, and the local **Frosted Mineral Glass Studio** backend.

## Option A: Skills Only (Zero Python / No MCP)

```powershell
npx skills add whh110112/human-writing-skills
```

OpenCode discovers all three skills (`human-writing`, `fiction-craft`, `longform-studio`).

## Option B: Standalone MCP Config (Recommended for Deterministic Lint & Studio)

Copy [`opencode.json`](./opencode.json) into your project root as `opencode.json` (or merge its `"mcp": { "human-writing": ... }` block into `~/.config/opencode/opencode.json`).

If you prefer a pre-installed Python environment instead of `uvx`:

```json
{
  "mcp": {
    "human-writing": {
      "type": "local",
      "command": ["python", "-m", "humanwriting.mcp_server", "--profile", "agent", "--root", "."],
      "enabled": true
    }
  }
}
```

## UI Display in OpenCode

- OpenCode TUI / CLI does **not** render embedded MCP App (`ui://`) iframes inside the terminal.
- To open **Human Writing Studio** (Frosted Mineral Glass UI with Light/Dark themes, **中文 / EN** switch, Paragraph Anchor Map, DAG Board, and Blind A/B review) in your default browser right alongside OpenCode, run:

```powershell
uvx --from human-writing-skills human-writing-mcp --http --open --root .
```

This automatically opens `http://127.0.0.1:8765/studio`. (OpenCode v2.2.0+ also has an experimental desktop plugin surface `./gui-experimental`, while standard CLI/TUI workflows use the browser Studio URL above.)
