import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { Context, Service } from '@deepseek-ai/cordis'
import SystemPrompt, { renderPrompt } from '@deepseek-ai/dsh-system-prompt'
import ToolRuntime from '@deepseek-ai/dsh-tools'
import * as NativeToolRegistry from '@deepseek-ai/dsh-tool-registry-native'
import SkillRegistry from '@deepseek-ai/dsh-skill'
import WebServer from '@deepseek-ai/dsh-host-webserver'
import * as WritingPlugin from '../index.js'
import { agentCapabilitiesTool, evaluateStudioAdmission, longFormGuidanceTool } from '../adapter.js'

class StubSessionProjections extends Service {
  constructor(ctx) {
    super(ctx, 'sessionProjections', true)
  }
  async register() {
    return { stateOf: () => undefined }
  }
}

async function setupBaseContext(ctx) {
  await ctx.plugin(StubSessionProjections)
  await ctx.plugin(SystemPrompt)
  await ctx.plugin(ToolRuntime)
  await ctx.plugin(NativeToolRegistry)
}

async function executeTool(ctx, callId, name, args) {
  const batch = await ctx.tools.execute({
    signal: new AbortController().signal,
    calls: [{id: callId, name, arguments: JSON.stringify(args)}],
  })
  return batch.results[0].result
}

test('official Cordis + MCP mounts, assembles writing guidance, calls tools, and unloads', {timeout: 20000}, async () => {
  const ctx = new Context()
  try {
    await setupBaseContext(ctx)
    await ctx.plugin(SkillRegistry)
    const plugin = ctx.plugin(WritingPlugin, {serverName: 'writing-integration'})
    await plugin
    const skillNames = (await ctx.skills.list()).map(s => s.name)
    for (const expected of ['human-writing', 'fiction-craft', 'longform-studio']) {
      assert.ok(skillNames.includes(expected), `SkillRegistry exposes ${expected}`)
    }
    const name = 'mcp__writing-integration__compile_generation_prompt'
    const guidanceName = longFormGuidanceTool('writing-integration')
    assert.ok(ctx.tools.get(name), 'MCP tool is discovered through the official client')
    const capabilitiesName = agentCapabilitiesTool('writing-integration')
    const capabilities = await executeTool(ctx, 'capabilities-test', capabilitiesName, {})
    assert.equal(capabilities.isError, false)
    assert.equal(JSON.parse(capabilities.content[0].text).available, false)
    const prompt = renderPrompt(await ctx.systemPrompt.assemble({}))
    assert.match(prompt, /Human Writing for DSH/)
    assert.ok(prompt.includes(guidanceName))
    assert.doesNotMatch(prompt, /Map that child ID/)
    const guidance = await executeTool(ctx, 'writing-guidance', guidanceName, {})
    assert.equal(guidance.isError, false)
    assert.match(guidance.content[0].text, /subagent with description and prompt/)
    assert.match(guidance.content[0].text, /not independent agents/)
    assert.match(guidance.content[0].text, /result_schema, and claim_token unchanged/)
    assert.match(guidance.content[0].text, /Reject stale child results/)
    for (const tool of ['plan_long_form_writing', 'list_writing_tasks', 'claim_writing_task',
      'submit_writing_result', 'verify_writing_project', 'assemble_writing_project']) {
      assert.ok(ctx.tools.get(`mcp__writing-integration__${tool}`), `real MCP exposes ${tool}`)
    }
    const planning = ctx.tools.get('mcp__writing-integration__plan_long_form_writing')
    assert.deepEqual(planning.parameters.properties.length_unit.enum, ['characters', 'words'])
    assert.deepEqual(planning.parameters.properties.execution_mode.enum, ['sequential', 'contract'])
    const submission = ctx.tools.get('mcp__writing-integration__submit_writing_result')
    assert.equal(submission.parameters.properties.result.type, 'object')
    assert.ok(submission.parameters.required.includes('agent_id'))
    const result = await executeTool(ctx, 'writing-test-1', name, {
      style: 'academic-paper', task: 'Describe the supplied results without inventing citations.',
    })
    assert.equal(result.isError, false)
    assert.match(result.content[0].text, /generation-quality/)
    await plugin.dispose()
    assert.equal(ctx.tools.get(name), undefined)
    assert.equal(ctx.tools.get(guidanceName), undefined)
    assert.equal(ctx.tools.get(capabilitiesName), undefined)
    assert.equal((await ctx.skills.list()).length, 0)
    assert.doesNotMatch(renderPrompt(await ctx.systemPrompt.assemble({})), /Human Writing for DSH/)
  } finally {
    await ctx.fiber.dispose()
  }
})

test('tools-only mode retains on-demand guidance without a prompt section', {timeout: 20000}, async () => {
  const ctx = new Context()
  try {
    await setupBaseContext(ctx)
    const plugin = ctx.plugin(WritingPlugin, {serverName: 'tools-only', generationGuidance: false})
    await plugin
    assert.ok(ctx.tools.get(longFormGuidanceTool('tools-only')))
    assert.doesNotMatch(renderPrompt(await ctx.systemPrompt.assemble({})), /Human Writing for DSH/)
    await plugin.dispose()
    assert.equal(ctx.tools.get(longFormGuidanceTool('tools-only')), undefined)
  } finally {
    await ctx.fiber.dispose()
  }
})

test('real Cordis/MCP plans, claims, submits, and enforces writing approval gates', {timeout: 20000}, async () => {
  const root = mkdtempSync(join(tmpdir(), 'writing-cordis-'))
  writeFileSync(join(root, 'outline.md'), 'A courier arrives.', 'utf8')
  const ctx = new Context()
  let callId = 0
  const call = (name, args) => executeTool(ctx, `workflow-${++callId}`, `mcp__writing-workflow__${name}`, args)
  const value = result => {
    assert.equal(result.isError, false, JSON.stringify(result.content))
    return JSON.parse(result.content[0].text)
  }
  try {
    await setupBaseContext(ctx)
    await ctx.plugin(WritingPlugin, {root, serverName: 'writing-workflow'})
    const plan = value(await call('plan_long_form_writing', {
      outline_path: 'outline.md', output_dir: 'project', style: 'fiction',
      target_length: 10000, chunk_size: 5000, length_unit: 'words', execution_mode: 'sequential',
    }))
    assert.equal(plan.length_unit, 'words')
    assert.equal(plan.chunk_count, 2)
    const packageArgs = {package_dir: 'project'}
    const listed = value(await call('list_writing_tasks', packageArgs))
    assert.deepEqual(listed.tasks.filter(task => task.ready).map(task => task.task_id), ['outline-check'])
    const blocked = await call('claim_writing_task', {...packageArgs, task_id: 'chunk-plan', agent_id: 'planner-pass'})
    assert.equal(blocked.isError, true)
    const identity = {...packageArgs, task_id: 'outline-check', agent_id: 'outline-pass'}
    const claim = value(await call('claim_writing_task', identity))
    assert.equal(claim.agent_id, identity.agent_id)
    assert.match(claim.content, /A courier arrives/)
    assert.ok(claim.result_schema)
    assert.equal(typeof claim.claim_token, 'string')
    assert.ok(claim.claim_token.length > 0)
    assert.equal(claim.result_schema.claim_token, claim.claim_token)
    const resumed = value(await call('claim_writing_task', identity))
    assert.equal(resumed.claim_token, claim.claim_token)
    assert.deepEqual(resumed.result_schema, claim.result_schema)
    const receipt = {decision: 'pass', coverage: [{id: 'O0001', quote: 'A courier arrives.', note: 'No conflicting prerequisites.'}], issues: []}
    assert.equal((await call('submit_writing_result', {...identity, result: receipt})).isError, true)
    const result = {...receipt, claim_token: claim.claim_token}
    assert.equal((await call('submit_writing_result', {...identity, result: {...result, claim_token: 'stale-token'}})).isError, true)
    assert.equal((await call('submit_writing_result', {...identity, agent_id: 'wrong-pass', result})).isError, true)
    value(await call('submit_writing_result', {...identity, result}))
    const next = value(await call('list_writing_tasks', packageArgs))
    assert.ok(next.tasks.some(task => task.task_id === 'chunk-plan' && task.ready))
    assert.equal(value(await call('verify_writing_project', packageArgs)).ready_for_assembly, false)
    assert.equal((await call('assemble_writing_project', {...packageArgs, output_path: 'manuscript.md'})).isError, true)

    const planner = {...packageArgs, task_id: 'chunk-plan', agent_id: 'planner-pass'}
    const planClaim = value(await call('claim_writing_task', planner))
    value(await call('submit_writing_result', {...planner, result: {
      claim_token: planClaim.claim_token, style_contract: 'Plain English fixture prose.',
      chunks: [1, 2].map(index => ({
        id: `chunk-000${index}`, title: 'Arrival', brief: 'Establish the courier arrival.',
        outline_ids: ['O0001'], entry_state: 'Courier approaching.', exit_state: 'Courier present.',
        source_ids: [], reference_ids: [], depends_on: [], independent: false,
      })),
    }}))
    const writer = {...packageArgs, task_id: 'write-0001', agent_id: 'writer-pass'}
    const firstAttempt = value(await call('claim_writing_task', writer))
    // Repeated fixture text tests protocol transport and length checks, not prose quality.
    const text = 'courier '.repeat(5000).trim()
    const draft = {
      claim_token: firstAttempt.claim_token, text, covered_outline_ids: ['O0001'],
      state: {}, state_changes: [], pending_threads: [], handoff: 'Courier has arrived.',
    }
    value(await call('submit_writing_result', {...writer, result: draft}))
    const editor = {...packageArgs, task_id: 'review-0001', agent_id: 'editor-pass'}
    const editClaim = value(await call('claim_writing_task', editor))
    value(await call('submit_writing_result', {...editor, result: {
      claim_token: editClaim.claim_token, decision: 'revise',
      text_sha256: createHash('sha256').update(text).digest('hex'),
      coverage: [{id: 'P0001', quote: 'courier courier', note: 'Repeated fixture needs revision.'}],
      checks: Object.fromEntries(['outline', 'continuity', 'voice', 'naturalness'].map(key =>
        [key, {status: key === 'naturalness' ? 'issue' : 'pass', note: 'Protocol fixture assessment.'}])),
      issues: [{paragraph_id: 'P0001', quote: 'courier', reason: 'Repeated wording.', suggestion: 'Vary the prose.'}],
    }}))
    const revision = value(await call('claim_writing_task', writer))
    assert.notEqual(revision.claim_token, firstAttempt.claim_token)
    assert.equal(revision.result_schema.claim_token, revision.claim_token)
    assert.equal(value(await call('claim_writing_task', writer)).claim_token, revision.claim_token)
    const stale = await call('submit_writing_result', {...writer, result: draft})
    assert.equal(stale.isError, true, 'old child output cannot complete the new revision attempt')
    assert.match(JSON.stringify(stale.content), /claim.token|stale|attempt/i)
    const stillClaimed = value(await call('list_writing_tasks', packageArgs))
    assert.equal(stillClaimed.tasks.find(task => task.task_id === writer.task_id).status, 'claimed')
  } finally {
    await ctx.fiber.dispose()
    assert.equal(dirname(root), resolve(tmpdir()))
    assert.ok(basename(root).startsWith('writing-cordis-'))
    rmSync(root, {recursive: true, force: true})
  }
})

test('DSH 0.3 on-demand agent profile and WebServer Studio UI + RPC work and dispose cleanly', {timeout: 20000}, async () => {
  const root = mkdtempSync(join(tmpdir(), 'writing-studio-web-'))
  writeFileSync(join(root, 'scene.md'), '雨落在玻璃窗上。', 'utf8')
  const ctx = new Context()
  try {
    await setupBaseContext(ctx)
    await ctx.plugin(SkillRegistry)
    await ctx.plugin(WebServer, {host: '127.0.0.1', port: 0})
    ctx.on('webserver/authorize', () => ({kind: 'allow', peer: {id: 'test-peer', kind: 'user', signal: new AbortController().signal}}), {global: true})
    const plugin = ctx.plugin(WritingPlugin, {
      root,
      serverName: 'hw-ondemand',
      toolLoading: 'on-demand',
      mcpProfile: 'agent',
    })
    await plugin

    // On-demand loading exposes the loader tool instead of dumping all MCP schemas up front.
    assert.ok(ctx.tools.get('mcp__hw-ondemand__load_tools'), 'on-demand loader is registered')
    assert.equal(ctx.tools.get('mcp__hw-ondemand__compile_generation_prompt'), undefined)

    const origin = ctx.webServer.getOrigin()

    const htmlRes = await fetch(`${origin}/plugins/human-writing`)
    assert.equal(htmlRes.status, 200)
    const html = await htmlRes.text()
    assert.match(html, /Human Writing Studio/)

    const rpcRes = await fetch(`${origin}/plugins/human-writing/api/rpc`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: {name: 'studio_get_state', arguments: {}},
      }),
    })
    assert.equal(rpcRes.status, 200)
    const rpcJson = await rpcRes.json()
    assert.ok(rpcJson.result.structuredContent.files.includes('scene.md'))

    const entries = []
    ctx.emit('webserver/entry-url', origin, entries)
    assert.ok(entries.some(entry => entry.url === `${origin}/plugins/human-writing`))

    await plugin.dispose()
  } finally {
    await ctx.fiber.dispose()
    rmSync(root, {recursive: true, force: true})
  }
})

test('Studio route admission accepts WebServer-admitted owner peer and handles connection.admit safely', {timeout: 20000}, async () => {
  // Admitted owner peer succeeds even when connection.admit expects absolute URLs (DSH 0.3/0.4 behavior).
  const strictAdmit = {
    admit(trustReq) {
      new URL(trustReq.url)
      return {rejection: 403}
    },
  }
  assert.deepEqual(
    evaluateStudioAdmission({url: '/plugins/human-writing/api/rpc', headers: {host: '127.0.0.1:3080'}}, {id: 'owner-1', principal: {kind: 'owner'}}, strictAdmit),
    {allowed: true, status: 200, peer: {id: 'owner-1', principal: {kind: 'owner'}}},
  )
  assert.deepEqual(
    evaluateStudioAdmission({}, {id: 'guest-1', principal: {kind: 'guest'}}, strictAdmit),
    {allowed: false, status: 403},
  )
  let capturedTrustUrl = ''
  const capturingAdmit = {
    admit(trustReq) {
      capturedTrustUrl = trustReq.url
      return {peer: {id: 'user-1', principal: {kind: 'owner'}}}
    },
  }
  assert.deepEqual(
    evaluateStudioAdmission({url: '/plugins/human-writing/api/rpc', headers: {host: '127.0.0.1:3080'}}, null, capturingAdmit, {protocol: 'http:'}),
    {allowed: true, status: 200, peer: {id: 'user-1', principal: {kind: 'owner'}}},
  )
  assert.equal(capturedTrustUrl, 'http://127.0.0.1:3080/plugins/human-writing/api/rpc')
  assert.deepEqual(
    evaluateStudioAdmission({url: '/plugins/human-writing', headers: {host: '127.0.0.1:3080'}}, null, {admit: () => ({rejection: 403})}),
    {allowed: false, status: 403},
  )
  assert.deepEqual(evaluateStudioAdmission({}, null, {requestRejection: () => 401}), {allowed: false, status: 401})
  assert.deepEqual(evaluateStudioAdmission({}, null, {requestRejection: () => undefined}), {allowed: true, status: 200, peer: null})
  assert.deepEqual(evaluateStudioAdmission({}, null, null), {allowed: false, status: 503})

  const root = mkdtempSync(join(tmpdir(), 'writing-studio-admit-'))
  const sessionRoot = mkdtempSync(join(tmpdir(), 'writing-studio-session-'))
  writeFileSync(join(root, 'default.md'), 'Default root draft.', 'utf8')
  writeFileSync(join(sessionRoot, 'active-chapter.md'), 'Active session chapter draft.', 'utf8')
  const ctx = new Context()
  let authMode = 'deny'
  class RealShapeConnection extends Service {
    constructor(c) { super(c, 'connection', true) }
    admit(trustReq) {
      // Mirrors DSH 0.4 HostConnectionService.admit calling new URL(request.url)
      new URL(trustReq.url)
      return authMode === 'allow'
        ? {peer: {id: 'owner-peer', principal: {kind: 'owner'}}}
        : {rejection: 403}
    }
  }
  class MockWorkspaceRegistry extends Service {
    constructor(c) { super(c, 'workspaceRegistry', true) }
    resolveBySession(sessionId) {
      if (sessionId !== 'sess-42') return undefined
      return {
        defaultEnvironmentId: 'env-42',
        getSessionHeaders: () => [{id: 'sess-42', cwd: sessionRoot}],
      }
    }
  }
  try {
    await setupBaseContext(ctx)
    await ctx.plugin(RealShapeConnection)
    await ctx.plugin(MockWorkspaceRegistry)
    await ctx.plugin(WebServer, {host: '127.0.0.1', port: 0})
    ctx.on('webserver/authorize', () => {
      if (authMode === 'guest') {
        return {kind: 'allow', peer: {id: 'guest-peer', principal: {kind: 'guest'}, signal: new AbortController().signal}}
      }
      if (authMode === 'allow') {
        return {kind: 'allow', peer: {id: 'owner-peer', principal: {kind: 'owner'}, signal: new AbortController().signal}}
      }
      return {kind: 'deny', status: 403}
    }, {global: true})
    const plugin = ctx.plugin(WritingPlugin, {root, serverName: 'hw-admit'})
    await plugin
    const origin = ctx.webServer.getOrigin()

    const blockedHtml = await fetch(`${origin}/plugins/human-writing`)
    assert.equal(blockedHtml.status, 403)
    assert.equal(blockedHtml.headers.get('cache-control'), 'no-store')

    authMode = 'guest'
    const guestRpc = await fetch(`${origin}/plugins/human-writing/api/rpc`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'studio_get_state', arguments: {}}}),
    })
    assert.equal(guestRpc.status, 403)

    authMode = 'allow'
    const okHtml = await fetch(`${origin}/plugins/human-writing`)
    assert.equal(okHtml.status, 200)

    const defaultRpc = await fetch(`${origin}/plugins/human-writing/api/rpc`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({jsonrpc: '2.0', id: 2, method: 'tools/call', params: {name: 'studio_get_state', arguments: {}}}),
    })
    assert.equal(defaultRpc.status, 200)
    assert.ok((await defaultRpc.json()).result.structuredContent.files.includes('default.md'))

    const sessionRpc = await fetch(`${origin}/plugins/human-writing/api/rpc`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'X-DSH-Session-Id': 'sess-42'},
      body: JSON.stringify({jsonrpc: '2.0', id: 3, method: 'tools/call', params: {name: 'studio_get_state', arguments: {}}}),
    })
    assert.equal(sessionRpc.status, 200)
    assert.ok((await sessionRpc.json()).result.structuredContent.files.includes('active-chapter.md'))

    const headerPathRpc = await fetch(`${origin}/plugins/human-writing/api/rpc`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-DSH-Workspace-Root-Encoded': encodeURIComponent(sessionRoot),
      },
      body: JSON.stringify({jsonrpc: '2.0', id: 4, method: 'tools/call', params: {name: 'studio_get_state', arguments: {}}}),
    })
    assert.equal(headerPathRpc.status, 200)
    assert.ok((await headerPathRpc.json()).result.structuredContent.files.includes('active-chapter.md'))

    await plugin.dispose()
  } finally {
    await ctx.fiber.dispose()
    rmSync(root, {recursive: true, force: true})
    rmSync(sessionRoot, {recursive: true, force: true})
  }
})
