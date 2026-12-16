DSH Writing Plugin 0.5.0 bundles Human Writing core 0.19.0, 3 lean Agent Skills, narrative-anchoring lint/MCP diagnostics, and the Frosted Mineral Glass Human Writing Studio UI.

## What's New in 0.5.0 / Core 0.19.0

- **Narrative Anchoring & Anti-Montage Rules (`ANCHOR001`–`ANCHOR003`, `FLOW001`)**: flags bare subjectless setting opens (`办公室在…`), opening character spec-sheet dumps with delayed relationship anchors, and ungrounded `[event]那天` jumps across `lint_text` and the new `check_narrative_anchors` MCP tool.
- **Glacial Ink & Frosted Mineral Glass Studio UI**: redesigned `/plugins/human-writing` (DSH Web) and browser Studio (`--http --open`) with layered frosted glass (`backdrop-filter`), Light Frost & Dark Obsidian themes, inline **中文 / EN** switcher, and the **Paragraph Anchor Map** view.
- **Standalone & On-Demand Plugin Experience**: ships bundled skills (`ctx.skills`), `get_writing_guide` prompt fallback, `toolLoading: 'on-demand'`, and `mcpProfile: 'agent'` for DSH `0.3.0-rc.2` and Cordis `4.2.0` (backward-compatible with DSH `0.2.x`).

## DSH 0.3.0-rc.2 / Cordis 4.2.0 Support

- Upgraded and integration-tested against official DSH `0.3.0-rc.2` (`dsh-mcp-client`, `dsh-system-prompt`, `dsh-tools`, `dsh-tool-registry-native`, `dsh-skill`, `dsh-host-webserver`) and `@deepseek-ai/cordis` `4.2.0`.
- Eliminated system-prompt double injection by slimming `writingGuidance()` and defaulting `cordis.patch.yml` to `toolLoading: 'on-demand'` and `mcpProfile: 'agent'`.
- Registered `human-writing`, `fiction-craft`, and `longform-studio` natively via `@deepseek-ai/dsh-skill` (`ctx.skills`).
- Added the live **Human Writing Studio** web UI at `/plugins/human-writing` via `@deepseek-ai/dsh-host-webserver` (workspace defaults, long-form board, lint highlighter, ledger viewer, and blind A/B voting).
- Decoupled internal Python compiler templates into `humanwriting/prompts/` so root `skills/` stays 100% compliant with modern Agent Skills discovery.

## Agent Mode And Reliability

- On-demand caller-scoped delegation discovery and configurable `delegationToolName`.
- Full paged assignments, visible claim leases and explicit expired-claim status.
- Correct serious-document source-check schemas and consistent MCP/core result limits.
- Official DSH 0.3.0-rc.2 and Cordis 4.2.0 integration tested; native live-model children
  still require a host provider, driver, permissions and available capacity.
- 按需检查智能体可见的委派工具，不代装驱动、不改变模型、不把启动当完成。

## 多 Agent 长篇写作

- 从大纲开始，依次完成大纲检查、分块规划、逐块写作、逐块独立审稿和全局衔接审核。
- 六万字符、每块五千字符规划为十二个写作任务及对应审稿任务；默认按依赖执行，显式独立契约允许受限并行。
- 交接累计事实状态和待承接事项，检查过渡证据、段落覆盖和相邻块；返修使受影响的后续结果失效。
- 详细编排协议按需加载，宿主缺少原生子代理执行器时明确说明角色轮次降级。

## Multi-Agent Long-Form Writing

The plugin adds outline checking, block planning, writers, independent per-block
editors, and final continuity review. Explicit state contracts govern parallel
blocks; sequential dependencies remain the default. Claims and versioned results
prevent stale workers or outdated approvals from entering final assembly.

Install:

```sh
dsh plugin --profile web add https://github.com/whh110112/human-writing-skills/releases/download/dsh-v0.5.0/dsh-advanced-human-writing.tgz
```

Use `desktop` for a desktop profile. Requires Python 3.10+ on PATH (or an explicit
pythonCommand) and Node ^22.19.0 or >=24. Tested with official DSH 0.3.0-rc.2
and Cordis 4.2.0 packages. Actual native delegation requires the host's subagent service,
provider, tool and model driver. Live-model child execution has not been exercised.

Validation: Full Python test suite, 10 DSH integration tests, and isolated tarball verification pass.
