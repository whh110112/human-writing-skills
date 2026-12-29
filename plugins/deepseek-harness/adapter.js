import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { delimiter, dirname, resolve } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const BUNDLED_SKILL_NAMES = ['human-writing', 'fiction-craft', 'longform-studio']
const STUDIO_ROUTE_PATH = '/plugins/human-writing'
const STUDIO_RPC_PATH = '/plugins/human-writing/api/rpc'
const MAX_STUDIO_RPC_BYTES = 1024 * 1024

export const longFormGuidanceTool = serverName => `writing__${serverName}__longform_guidance`
export const agentCapabilitiesTool = serverName => `writing__${serverName}__agent_capabilities`

export function agentCapabilities(ctx, toolName, agent) {
  const definition = ctx.tools.get(toolName, agent)
  return {
    delegation_tool: toolName,
    available: Boolean(definition),
    mode: definition ? 'native-tool-visible' : 'sequential-role-passes',
    parameters: definition?.parameters ?? null,
    runtime_verified: false,
    note: definition
      ? 'Tool is visible in the calling agent scope. Startup, provider, depth, permissions and completion still require runtime checks. Use only its advertised parameters; do not change model or preset without authorization.'
      : 'No visible configured delegation tool. Recheck after provider changes; disclose sequential role passes, not independent agents.',
  }
}

export function longFormWritingGuidance(serverName = 'human-writing') {
  const tool = name => `mcp__${serverName}__${name}`
  return `# Long-form writing orchestration
Use for requested output >=10,000 characters or words, or explicit multi-agent long-form writing,
not merely a long input or an ordinary long-form audit. Preserve the requested length unit.
First call ${agentCapabilitiesTool(serverName)} to inspect the configured delegation tool in
the current agent scope. Tool visibility is not proof of an operational provider or completed work.
Save the agreed outline through normal workspace tools; do not invent missing user facts.
Call ${tool('plan_long_form_writing')}(outline_path, output_dir, style, target_length,
chunk_size=5000, length_unit='characters'|'words', execution_mode='sequential', max_parallel=4,
context_paths?, source_paths?, reference_paths?). Context is project truth, sources are factual
evidence, references are voice only. All paths stay inside the configured writing root.

Order: outline checker -> chunk planner -> writer per chunk -> separate editor per chunk ->
final continuity reviewer -> assemble. IDs: outline-check -> chunk-plan -> write-0001 /
review-0001 pairs -> continuity. Call ${tool('list_writing_tasks')}(package_dir);
claim only ready tasks via ${tool('claim_writing_task')}(package_dir, task_id, agent_id).
The claim returns content (complete role-specific prompt) and result_schema: forward both
unchanged, never substitute a generic role prompt. Keep the claim's agent_id through
${tool('submit_writing_result')}(package_dir, task_id, result: object, agent_id).
Forward the full content, result_schema, and claim_token unchanged to the assigned role.
The submitted result.claim_token must copy the current claim_token, also supplied in
result_schema.claim_token. Track child ID, task ID, agent_id, and claim_token together.
Claims include lease_seconds. Before expiry, the same coordinator may renew by claiming
the same task with the same agent_id; an active renewal keeps the token. After expiry or
reissue never reuse old child output: cancel/settle it before starting a new assignment.
Large assignments may be file pointers: paginate the entire referenced material, not just previews.
An active same-agent resume keeps its token; a reclaim or revision attempt gets a new token.
Reject stale child results from an earlier attempt; never relabel them with a new token.
Use distinct writer/editor identities; retain each identity on bounded revision attempts.
The final reviewer must differ from all chunk writers.

If the host exposes a native delegation tool, use its advertised schema (DSH normally uses
subagent with description and prompt; toolName is configurable, and DSH 0.2.2+ supports
optional provider/model/reasoning_effort and agent_preset routing). DSH requires dsh-subagent,
a configured provider such as dsh-subagent-spawn-in-process, and dsh-tool-subagent; the service
or MCP alone is not an agent runner. A native start returns a child ID, NOT completed prose.
Map that child ID to the claimed agent_id, wait for its completion notice, then submit the
actual structured result unchanged. Never fabricate receipts or count a start as approval.
Do not assume a fresh child inherits conversation; forward the full claim and schema.
If delegation is absent, denied, or fails, disclose the limitation. Use honest sequential
distinct role passes, with role-pass identities rather than invented child IDs; explicitly
say they are not independent agents. Do not silently reassign an already claimed task.

After each submission, re-list readiness. Fix requests permit only the bounded revisions
allowed by the returned protocol. Stop and report exhausted or blocked work; do not bypass
approval or edit package state. Later tasks stay blocked until their predecessor is approved.
Parallel work is permitted ONLY in execution_mode='contract' with approved explicit independent
block entry/exit contracts, and only for ready tasks up to max_parallel and host capacity.
max_parallel bounds simultaneous claims, not guaranteed agent processes. 60000/5000 means
12 writing jobs plus their review jobs, not 12 guaranteed concurrent agents.
Otherwise run sequentially, even if the host suggests parallel independent delegation.
After all required approvals, call ${tool('verify_writing_project')}(package_dir), then
${tool('assemble_writing_project')}(package_dir, output_path). Never claim completion on
failed verification or assembly, and never publish externally without user instruction.`
}

function findOnPath(names, envPath) {
  const dirs = (envPath || '').split(delimiter).filter(Boolean)
  for (const name of names) {
    for (const dir of dirs) {
      const candidate = resolve(dir, name)
      if (existsSync(candidate)) return candidate
    }
  }
  return null
}

export function probePython(configured, options = {}) {
  const platform = options.platform ?? process.platform
  const env = options.env ?? process.env
  const cwd = options.cwd ?? process.cwd()
  if (configured !== undefined) {
    if (typeof configured !== 'string' || !configured.trim()) {
      throw new Error('pythonCommand must be an executable path.')
    }
    return configured.trim()
  }
  if (env.PYTHON && env.PYTHON.trim()) return env.PYTHON.trim()
  if (env.VIRTUAL_ENV) {
    const venvCandidates = platform === 'win32'
      ? [resolve(env.VIRTUAL_ENV, 'Scripts/python.exe')]
      : [resolve(env.VIRTUAL_ENV, 'bin/python3'), resolve(env.VIRTUAL_ENV, 'bin/python')]
    for (const cand of venvCandidates) {
      if (existsSync(cand)) return cand
    }
  }
  const cwdCandidates = platform === 'win32'
    ? [resolve(cwd, '.venv/Scripts/python.exe'), resolve(cwd, 'venv/Scripts/python.exe')]
    : [
        resolve(cwd, '.venv/bin/python3'),
        resolve(cwd, '.venv/bin/python'),
        resolve(cwd, 'venv/bin/python3'),
        resolve(cwd, 'venv/bin/python'),
      ]
  for (const cand of cwdCandidates) {
    if (existsSync(cand)) return cand
  }
  if (platform === 'win32' && env.USERPROFILE) {
    const localCandidates = [
      resolve(env.USERPROFILE, '.local/bin/python.exe'),
      resolve(env.USERPROFILE, '.local/bin/python3.13.exe'),
      resolve(env.USERPROFILE, '.local/bin/python3.12.exe'),
      resolve(env.USERPROFILE, '.local/bin/python3.11.exe'),
    ]
    for (const cand of localCandidates) {
      if (existsSync(cand)) return cand
    }
  }
  if (platform !== 'win32') {
    return findOnPath(['python3', 'python'], env.PATH) ?? 'python3'
  }
  return 'python'
}

export function resolveServerConfig(config = {}) {
  const root = resolve(config.root ?? process.cwd())
  if (!existsSync(resolve(packageRoot, 'humanwriting/mcp_server.py'))) {
    throw new Error('Writing runtime is missing. Install the repository-root bundle or the published release tarball.')
  }
  const command = probePython(config.pythonCommand)
  const serverName = config.serverName ?? 'human-writing'
  if (!/^[A-Za-z0-9_-]{1,32}$/.test(serverName)) throw new Error('serverName must contain 1–32 letters, numbers, underscores, or hyphens.')
  const timeout = config.toolCallTimeoutMs ?? 60000
  const delegationToolName = config.delegationToolName ?? 'subagent'
  if (typeof delegationToolName !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(delegationToolName)) {
    throw new Error('delegationToolName must be a tool identifier of at most 100 characters.')
  }
  if (!Number.isSafeInteger(timeout) || timeout < 1000) throw new Error('toolCallTimeoutMs must be an integer of at least 1000.')
  const toolLoading = config.toolLoading ?? 'eager'
  if (toolLoading !== 'eager' && toolLoading !== 'on-demand') {
    throw new Error("toolLoading must be 'eager' or 'on-demand'.")
  }
  const mcpProfile = config.mcpProfile ?? 'full'
  if (mcpProfile !== 'full' && mcpProfile !== 'agent' && mcpProfile !== 'core') {
    throw new Error("mcpProfile must be 'full', 'agent', or 'core'.")
  }
  if (!existsSync(root)) throw new Error('Writing workspace does not exist.')
  if (!statSync(root).isDirectory()) throw new Error('Writing workspace must be a directory.')
  return {
    transport: 'stdio',
    serverName,
    command,
    // -I ignores user-site and PYTHONPATH. Import only the bundled runtime before
    // considering the writing workspace, which may itself contain Python files.
    args: [
      '-I', '-X', 'utf8', '-c',
      'import runpy,sys; sys.path.insert(0,sys.argv.pop(1)); runpy.run_module("humanwriting.mcp_server",run_name="__main__")',
      packageRoot,
      '--profile', mcpProfile,
      '--root', root,
    ],
    env: {},
    cwd: root,
    toolCallTimeoutMs: timeout,
    closeTimeoutMs: 5000,
    failOnStartupError: true,
    toolLoading,
    catalogDescriptionMaxLength: 160,
  }
}

export function writingGuidance(serverName = 'human-writing') {
  const tool = name => `mcp__${serverName}__${name}`
  return `# Human Writing for DSH

Apply only to requested prose, rewriting, or editorial review — never to code or ordinary answers.
Load only the needed skill (\`human-writing\`, \`fiction-craft\`, or \`longform-studio\`) and card, or call ${tool('get_writing_guide')} if absent.
Separate factual sources from style references; never invent citations, metrics, or personal experience.
Run ${tool('lint_text')} (+ ${tool('check_narrative_anchors')} & ${tool('check_dialogue_voice')} on fiction; ${tool('verify_protected_content')} / ${tool('verify_fidelity')} on rewrites).
If VOICE001-004/DIAL001-003 fire, run a quick second-pass read-aloud dialogue polish.
Call ${tool('open_writing_studio')} (or ${STUDIO_ROUTE_PATH}) for Studio UI & blind A/B.
For >=10,000 requested output characters/words or explicit multi-agent long-form writing, call ${longFormGuidanceTool(serverName)}.`
}

function parseSkillMarkdown(raw, fallbackName) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    return { name: fallbackName, description: fallbackName, content: raw.trim() }
  }
  let name = fallbackName
  let description = fallbackName
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1).trim()
    if (key === 'name' && value) name = value
    if (key === 'description' && value) description = value
  }
  return { name, description, content: match[2].trim() }
}

export function loadBundledSkills() {
  const skills = []
  for (const name of BUNDLED_SKILL_NAMES) {
    const skillDir = resolve(packageRoot, 'skills', name)
    const skillPath = resolve(skillDir, 'SKILL.md')
    if (!existsSync(skillPath)) continue
    const raw = readFileSync(skillPath, 'utf8')
    const parsed = parseSkillMarkdown(raw, name)
    skills.push({
      name: parsed.name,
      description: parsed.description,
      content: parsed.content,
      path: skillPath,
      source: 'bundled',
      resourceBase: { kind: 'directory', path: skillDir },
    })
  }
  return skills
}

export function registerBundledSkills(ctx) {
  if (typeof ctx.inject !== 'function') return
  ctx.inject(['skills'], (subCtx) => {
    for (const skill of loadBundledSkills()) {
      subCtx.skills.register(skill)
    }
  })
}

function createStudioPythonWorker(serverConfig) {
  let child = null
  let lines = null
  let nextId = 0
  let queue = Promise.resolve()
  const pending = new Map()

  const rejectAll = (err) => {
    for (const entry of pending.values()) entry.reject(err)
    pending.clear()
  }

  const ensureWorker = () => {
    if (child && !child.killed && child.exitCode === null) return child
    const workerArgs = [
      '-I', '-X', 'utf8', '-c',
      'import runpy,sys; sys.path.insert(0,sys.argv.pop(1)); runpy.run_module("humanwriting.mcp_server",run_name="__main__")',
      packageRoot,
      '--profile', 'full',
      '--root', serverConfig.cwd,
    ]
    child = spawn(serverConfig.command, workerArgs, {
      cwd: serverConfig.cwd,
      stdio: ['pipe', 'pipe', 'pipe'],
    })
    lines = createInterface({ input: child.stdout })
    lines.on('line', (line) => {
      if (!line.trim()) return
      try {
        const msg = JSON.parse(line)
        const waiter = pending.get(msg.id)
        if (waiter) {
          pending.delete(msg.id)
          waiter.resolve(msg)
        }
      } catch (err) {
        rejectAll(err)
      }
    })
    child.on('error', (err) => rejectAll(err))
    child.on('exit', (code) => {
      rejectAll(new Error(`Studio worker exited (${code})`))
      child = null
    })
    return child
  }

  const callRpc = (payload) => {
    const run = async () => {
      const proc = ensureWorker()
      const id = ++nextId
      const request = { ...payload, jsonrpc: '2.0', id }
      return await new Promise((resolvePromise, rejectPromise) => {
        const timer = setTimeout(() => {
          pending.delete(id)
          rejectPromise(new Error('Studio RPC timeout'))
        }, serverConfig.toolCallTimeoutMs)
        pending.set(id, {
          resolve: (value) => { clearTimeout(timer); resolvePromise(value) },
          reject: (err) => { clearTimeout(timer); rejectPromise(err) },
        })
        proc.stdin.write(JSON.stringify(request) + '\n')
      })
    }
    const next = queue.then(run, run)
    queue = next.catch(() => {})
    return next
  }

  const dispose = async () => {
    rejectAll(new Error('Studio worker disposed'))
    if (!child) return
    const proc = child
    child = null
    try { lines?.close() } catch {}
    try { proc.stdin.end() } catch {}
    if (proc.exitCode === null) {
      const closed = once(proc, 'close').catch(() => {})
      try { proc.kill() } catch {}
      await Promise.race([closed, new Promise(r => setTimeout(r, 1500))])
    }
  }

  return { callRpc, dispose }
}

function readJsonBody(req, maxBytes) {
  return new Promise((resolvePromise, rejectPromise) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > maxBytes) {
        rejectPromise(Object.assign(new Error('Request body too large'), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8')
        resolvePromise(JSON.parse(raw))
      } catch {
        rejectPromise(Object.assign(new Error('Invalid JSON payload'), { status: 400 }))
      }
    })
    req.on('error', rejectPromise)
  })
}

function isHttpErrorStatus(value) {
  return Number.isInteger(value) && value >= 400 && value <= 599
}

export function evaluateStudioAdmission(req, peer, connection) {
  if (connection && typeof connection.admit === 'function') {
    try {
      const decision = connection.admit(req)
      if (!decision || typeof decision !== 'object' || Array.isArray(decision)) {
        return { allowed: false, status: 503 }
      }
      if (Object.hasOwn(decision, 'rejection')) {
        return {
          allowed: false,
          status: isHttpErrorStatus(decision.rejection) ? decision.rejection : 503,
        }
      }
      if (Object.hasOwn(decision, 'peer') && decision.peer && typeof decision.peer === 'object') {
        return { allowed: true, status: 200, peer: decision.peer }
      }
      return { allowed: false, status: 503 }
    } catch {
      return { allowed: false, status: 503 }
    }
  }
  if (connection && typeof connection.requestRejection === 'function') {
    try {
      const rejection = connection.requestRejection(req)
      if (rejection === undefined) {
        return { allowed: true, status: 200, peer: peer ?? null }
      }
      return {
        allowed: false,
        status: isHttpErrorStatus(rejection) ? rejection : 503,
      }
    } catch {
      return { allowed: false, status: 503 }
    }
  }
  if (peer && typeof peer === 'object') {
    return { allowed: true, status: 200, peer }
  }
  return { allowed: false, status: 503 }
}

function rejectStudioAdmission(res, status) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32001, message: `Unauthorized (${status})` } }))
}

export function mountStudioWebRoutes(ctx, serverConfig, _config = {}) {
  if (typeof ctx.inject !== 'function') return
  ctx.inject(['webServer'], (subCtx) => {
    const auth = 'required'
    const worker = createStudioPythonWorker(serverConfig)
    const studioHtmlPath = resolve(packageRoot, 'humanwriting/studio_app.html')
    const checkAdmission = (req, res, peer) => {
      const connection = subCtx.get?.('connection') ?? ctx.get?.('connection')
      const verdict = evaluateStudioAdmission(req, peer, connection)
      if (!verdict.allowed) {
        rejectStudioAdmission(res, verdict.status)
        return false
      }
      return true
    }

    subCtx.effect(() => {
      const offHtml = subCtx.webServer.register({
        kind: 'exact',
        path: STUDIO_ROUTE_PATH,
        auth,
        handler: async (req, res, peer) => {
          if (!checkAdmission(req, res, peer)) return
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.writeHead(405, { Allow: 'GET, HEAD' })
            res.end()
            return
          }
          const html = existsSync(studioHtmlPath)
            ? readFileSync(studioHtmlPath, 'utf8')
            : '<!doctype html><html><body><h1>Human Writing Studio</h1></body></html>'
          res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
          })
          res.end(req.method === 'HEAD' ? undefined : html)
        },
      })

      const offRpc = subCtx.webServer.register({
        kind: 'exact',
        path: STUDIO_RPC_PATH,
        auth,
        handler: async (req, res, peer) => {
          if (!checkAdmission(req, res, peer)) return
          if (req.method !== 'POST') {
            res.writeHead(405, { Allow: 'POST' })
            res.end()
            return
          }
          try {
            const payload = await readJsonBody(req, MAX_STUDIO_RPC_BYTES)
            const reply = await worker.callRpc(payload)
            res.writeHead(200, {
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': 'no-store',
            })
            res.end(JSON.stringify(reply))
          } catch (err) {
            const status = err.status ?? 500
            res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
            res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32603, message: err.message } }))
          }
        },
      })

      const offEntry = subCtx.on('webserver/entry-url', (baseUrl, entries) => {
        entries.push({
          label: 'Human Writing Studio',
          url: `${baseUrl}${STUDIO_ROUTE_PATH}`,
          open: false,
        })
      }, { global: true })

      return async () => {
        offEntry()
        offRpc()
        offHtml()
        await worker.dispose()
      }
    }, 'human-writing.studio-web')
  })
}

export async function mountWritingPlugin(ctx, config, mountMcp) {
  const serverConfig = resolveServerConfig(config)
  await mountMcp(ctx, serverConfig)
  ctx.tools.register({
    name: agentCapabilitiesTool(serverConfig.serverName),
    description: 'Inspect the configured native delegation tool in the calling agent scope. Does not start agents or prove provider readiness.',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    output: { schema: { type: 'object' }, render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }] },
    async execute(_args, exec) { return agentCapabilities(ctx, config.delegationToolName ?? 'subagent', exec.agent) },
  })
  ctx.tools.register({
    name: longFormGuidanceTool(serverConfig.serverName),
    description: 'Load the long-form drafting protocol only for >=10,000 requested output characters/words or explicit multi-agent long-form writing. Does not start agents.',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    output: { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value }] },
    async execute() { return longFormWritingGuidance(serverConfig.serverName) },
  })
  if (config.generationGuidance !== false) {
    ctx.systemPrompt.section({
      name: `human-writing:${serverConfig.serverName}`,
      order: 7500,
      interpolate: false,
      text: writingGuidance(serverConfig.serverName),
    })
  }
  if (config.registerSkills !== false) {
    registerBundledSkills(ctx)
  }
  if (config.studioWebRoute !== false) {
    mountStudioWebRoutes(ctx, serverConfig, config)
  }
}
