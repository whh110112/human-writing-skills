DSH Writing Plugin 0.6.3 bundles Human Writing core 0.20.1, 3 lean Agent Skills, native DSH Client UI panels inside the left sidebar and session view tabs with automatic active-session workspace binding, compliant DSH host route admission, multilingual narrative-anchoring + dialogue-voice diagnostics, and the 8-language / 8-sector Frosted Mineral Glass Human Writing Studio UI with full DSH `0.4.0-rc.1` and Cordis `4.3.0` support.

## What's New in 0.6.3 / Core 0.20.1

- **Active DSH Session & Workspace Binding + Route Admission Fix (`RPC HTTP 503`)**: fixed `evaluateStudioAdmission` so WebServer-admitted owner peers succeed directly without re-passing relative Node `req.url` to `connection.admit`, and added `resolveStudioWorkspaceRoot` + `createStudioWorkerPool` alongside client `useSessions` / `useWorkspaces` tracking and a Session switcher so Studio automatically inspects the active DSH session's working directory.
- **Native DSH Client UI (`sidebar.panellist` + `main` + `conversation.view`)**: bundles `./client` (`plugins/deepseek-harness/client.js`, `dsh.client.platform: "web"`) so **Human Writing Studio** (`写作工作台` / `Writing Studio`) renders natively both in DSH's left sidebar navigation and as a session top view tab (`对话 | 轨迹 | 上下文 | 编队 | 写作工作台`), with Shadow DOM style isolation and live sync to DSH dark/light themes (`data-ds-dark-theme`) and locale changes.
- **Compliant DSH Host Route Admission**: declares `engines.dsh: ">=0.3.0-rc.1 <0.5.0"` and enforces fail-closed host session admission on `/plugins/human-writing` and `/plugins/human-writing/api/rpc` via `auth: 'required'` + owner `peer` / `connection.admit(trustReq)` / `connection.requestRejection(req)`.
- **Multilingual Dialogue Voice Track (`VOICE001`–`VOICE004`)**: checks 8-language dialogue turns (`zh`, `en`, `es`, `fr`, `pt`, `ja`, `ko`, `tr`) for missing spoken particles/interjections, formal prose leakage, rigid dialogue tags, and robotic turn symmetry, alongside the interactive **Dialogue Voice** sub-view in Studio and the `check_dialogue_voice` MCP tool.
- **8-Language Studio UI & 8 Interactive Genre Sector Cards**: includes an inline `EN / 中文 / ES / FR / PT / JA / KO / TR` selector, 8 genre cards (`fiction`, `webnovel`, `news-report`, `academic-paper`, `formal-document`, `argumentative`, `self-media`, `general`), native localized sample drafts, free-paste support, and localized Paragraph Anchor Map (`ANCHOR001`–`ANCHOR003`, `FLOW001`).

## DSH 0.3 / 0.4 & Cordis 4.3.0 Support

- Upgraded and integration-tested against official DSH `0.4.0-rc.1` (`dsh-mcp-client`, `dsh-system-prompt`, `dsh-tools`, `dsh-tool-registry-native`, `dsh-skill`, `dsh-host-webserver`) and `@deepseek-ai/cordis` `4.3.0` (compatible with DSH `>=0.3.0-rc.1 <0.5.0`).
- Eliminated system-prompt double injection by slimming `writingGuidance()` and defaulting `cordis.patch.yml` to `toolLoading: 'on-demand'` and `mcpProfile: 'agent'`.
- Registered `human-writing`, `fiction-craft`, and `longform-studio` natively via `@deepseek-ai/dsh-skill` (`ctx.skills`).
- Exposed the **Human Writing Studio** UI both natively inside DSH slots (`sidebar.panellist` / `main` / `conversation.view`) and via `/plugins/human-writing` (`@deepseek-ai/dsh-host-webserver`) with fail-closed route admission and per-workspace Python RPC workers.
- Decoupled internal Python compiler templates into `humanwriting/prompts/` so root `skills/` stays 100% compliant with modern Agent Skills discovery.

## Agent Mode And Reliability

- On-demand caller-scoped delegation discovery and configurable `delegationToolName`.
- Full paged assignments, visible claim leases and explicit expired-claim status.
- Correct serious-document source-check schemas and consistent MCP/core result limits.
- Official DSH 0.4.0-rc.1 and Cordis 4.3.0 integration tested; native live-model children
  still require a host provider, driver, permissions and available capacity.
- Use a `standard` session in DSH `0.3.0-rc.3+` / `0.4.0+`; the built-in `chat` preset restricts extensions to web search and fetch.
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
dsh plugin --profile web add https://github.com/whh110112/human-writing-skills/releases/download/dsh-v0.6.3/dsh-advanced-human-writing.tgz
```

Use `desktop` for a desktop profile. Requires Python 3.10+ on PATH (or an explicit
pythonCommand) and Node ^22.19.0 or >=24. Tested with official DSH 0.4.0-rc.1
and Cordis 4.3.0 packages. Actual native delegation requires the host's subagent service,
provider, tool and model driver. Live-model child execution has not been exercised.

Validation: Full Python test suite, 12 DSH host/client integration tests, Shadow DOM browser smoke checks, and isolated tarball verification pass.
