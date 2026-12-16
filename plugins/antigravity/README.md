# Human Writing Plugin for Antigravity

Bundles the three lean skills (`human-writing`, `fiction-craft`, `longform-studio`), compact plugin rules (`rules/AGENTS.md`), and the local MCP server (`--profile agent`) with the interactive **Human Writing Studio** MCP App (`aux_pane` + `global` sidebar entrypoints).

## Install

From the repository root (requires Python 3.10+, zero third-party packages):

```powershell
python scripts/install_antigravity_plugin.py
```

By default this installs to `~/.gemini/config/plugins/human-writing` and pins `sys.executable` into `mcp_config.json` so Antigravity does not hit `python` / `python3` or Windows Store alias issues.

Options:
- `--target <dir>`: Install to a custom plugin directory (e.g., `.agents/plugins/human-writing` for workspace-only sharing).
- `--root <dir>`: Pin a fixed writing project root instead of `.` (active workspace).
- `--python <path>`: Override the Python executable path.

## Verify

1. Open Antigravity **Customizations / Plugins** and confirm `human-writing` is enabled.
2. Open the side-pane **`+` menu** or left sidebar and select **Human Writing Studio** (or ask the agent to call `open_writing_studio`).
3. Enjoy the **Frosted Mineral Glass** UI (Light Frost & Dark Obsidian modes, bilingual **中文 / EN** switcher, live **Paragraph Anchor Map** diagnostics, long-form task board, and blind A/B ballots).
