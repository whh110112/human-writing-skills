import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps'

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag)
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined || val === null) continue
    if (key === 'className') node.className = val
    else if (key === 'textContent') node.textContent = val
    else if (key.startsWith('on') && typeof val === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), val)
    } else if (key === 'disabled' || key === 'selected' || key === 'checked') {
      node[key] = Boolean(val)
    } else {
      node.setAttribute(key, String(val))
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined || child === false) continue
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child)
  }
  return node
}

function resolveRpcEndpoint() {
  const path = window.location.pathname || '/'
  if (path.endsWith('/plugins/human-writing') || path.endsWith('/plugins/human-writing/')) {
    return '/plugins/human-writing/api/rpc'
  }
  return './api/rpc'
}

class StudioBridge {
  constructor(onPushResult) {
    this.mode = 'Web Studio'
    this.mcpApp = null
    this.rpcId = 0
    this.onPushResult = onPushResult
  }

  async init() {
    const app = new App({ name: 'Human Writing Studio', version: '0.18.0' }, {})
    app.ontoolinput = () => {}
    app.ontoolresult = (result) => {
      if (result && result.structuredContent) {
        this.onPushResult(result.structuredContent)
      }
    }
    app.onhostcontextchanged = (ctx) => {
      if (ctx?.theme) applyDocumentTheme(ctx.theme)
      if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
    }

    if (window.parent !== window) {
      try {
        await Promise.race([
          app.connect(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('MCP App handshake timeout')), 1200)),
        ])
        this.mcpApp = app
        this.mode = 'MCP App'
        const ctx = app.getHostContext()
        if (ctx?.theme) applyDocumentTheme(ctx.theme)
        if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
        return
      } catch {
        // Fall back to HTTP RPC when hosted outside an MCP App iframe.
      }
    }
    this.mode = 'Web Studio'
  }

  async callTool(name, args = {}) {
    let result
    if (this.mcpApp) {
      result = await this.mcpApp.callServerTool({ name, arguments: args })
    } else {
      const resp = await fetch(resolveRpcEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: ++this.rpcId,
          method: 'tools/call',
          params: { name, arguments: args },
        }),
      })
      if (!resp.ok) {
        throw new Error(`RPC HTTP ${resp.status}`)
      }
      const envelope = await resp.json()
      if (envelope.error) {
        throw new Error(envelope.error.message || 'JSON-RPC error')
      }
      result = envelope.result
    }
    if (result?.isError) {
      const msg = result.content?.[0]?.text || 'Tool call failed'
      throw new Error(msg)
    }
    if (result?.structuredContent) return result.structuredContent
    const rawText = result?.content?.[0]?.text || '{}'
    return JSON.parse(rawText)
  }
}

const store = {
  tab: 'overview',
  state: null,
  selectedPackageDir: '',
  packageDetail: null,
  lintInput: '',
  originalInput: '',
  lintStyle: '',
  lintReport: null,
  statsReport: null,
  protectionReport: null,
  fidelityReport: null,
  abOriginal: '',
  abCandidate: '',
  abBrief: '',
  abComparison: null,
  abReveal: null,
  banner: '',
  busy: false,
}

let bridge

function setBanner(msg) {
  store.banner = msg
  render()
}

async function refreshState() {
  store.busy = true
  render()
  try {
    const state = await bridge.callTool('studio_get_state', {})
    store.state = state
    if (!store.lintStyle) {
      store.lintStyle = state.config?.style || 'fiction'
    }
    if (!store.selectedPackageDir && state.packages?.length) {
      store.selectedPackageDir = state.packages[0].package_dir
    }
    if (store.selectedPackageDir) {
      try {
        store.packageDetail = await bridge.callTool('studio_inspect_package', {
          package_dir: store.selectedPackageDir,
        })
      } catch {
        store.packageDetail = null
      }
    }
    store.banner = ''
  } catch (err) {
    store.banner = `Failed to load state: ${err.message}`
  } finally {
    store.busy = false
    render()
  }
}

function hydrateFromPush(sc) {
  if (sc.active_tab) store.tab = sc.active_tab
  if (sc.state) {
    store.state = sc.state
    if (!store.lintStyle) store.lintStyle = sc.state.config?.style || 'fiction'
  }
  if (sc.selected_package) {
    store.selectedPackageDir = sc.selected_package.package_dir
    store.packageDetail = sc.selected_package
  }
  if (sc.selected_file) {
    store.lintInput = sc.selected_file.text || ''
    store.lintReport = sc.selected_file.lint || null
  }
  render()
}

function formatLease(seconds) {
  if (seconds === null || seconds === undefined) return ''
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}m ${secs}s left`
}

function statusPillClass(status) {
  if (status === 'approved' || status === 'pass') return 'pill pill-ok'
  if (status === 'claimed' || status === 'ready') return 'pill pill-accent'
  if (status === 'revise' || status === 'expired') return 'pill pill-warn'
  if (status === 'blocked' || status === 'error') return 'pill pill-danger'
  return 'pill'
}

function renderOverviewTab() {
  const state = store.state
  if (!state) return el('div', { className: 'card', textContent: 'Waiting for workspace state...' })

  const cfg = state.config || {}
  const styleSelect = el(
    'select',
    { id: 'cfg-style' },
    ['', 'general', ...(state.styles || [])].map((s) =>
      el('option', { value: s, textContent: s || '(unset)', selected: (cfg.style || '') === s }),
    ),
  )
  const docTypeSelect = el(
    'select',
    { id: 'cfg-doc-type' },
    ['', 'auto', 'general', ...(state.styles || [])].map((s) =>
      el('option', { value: s, textContent: s || '(unset)', selected: (cfg.document_type || '') === s }),
    ),
  )
  const contextInput = el('input', {
    type: 'text',
    id: 'cfg-context',
    value: cfg.context || '',
    placeholder: 'e.g. ledger.md or docs/outline.md',
  })

  const allowChips = el(
    'div',
    { className: 'chip-list' },
    (cfg.allow || []).length
      ? (cfg.allow || []).map((ruleId) =>
          el('span', { className: 'chip' }, [
            ruleId,
            el('button', {
              title: `Remove ${ruleId}`,
              textContent: '×',
              onClick: async () => {
                try {
                  await bridge.callTool('studio_update_config', { toggle_allow_rule: ruleId })
                  await refreshState()
                } catch (err) {
                  setBanner(err.message)
                }
              },
            }),
          ]),
        )
      : [el('span', { className: 'muted', textContent: 'No suppressed rules.' })],
  )

  const configCard = el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: 'Workspace Defaults (.humanwriting.json)' }),
      el('span', {
        className: state.config_path ? 'pill pill-ok' : 'pill',
        textContent: state.config_path ? 'Active' : 'Not Created',
      }),
    ]),
    state.config_error ? el('div', { className: 'status-banner', textContent: state.config_error }) : null,
    el('div', { className: 'field' }, [el('label', { textContent: 'Default Style' }), styleSelect]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Document Type' }), docTypeSelect]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Authoritative Context / Ledger Path' }), contextInput]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Allowed (Suppressed) Lint Rules' }), allowChips]),
    el('div', { className: 'row-actions' }, [
      el('button', {
        className: 'btn btn-primary',
        textContent: 'Save Defaults',
        onClick: async () => {
          try {
            await bridge.callTool('studio_update_config', {
              style: styleSelect.value,
              document_type: docTypeSelect.value,
              context: contextInput.value,
            })
            await refreshState()
            setBanner('Saved .humanwriting.json defaults.')
          } catch (err) {
            setBanner(`Save failed: ${err.message}`)
          }
        },
      }),
    ]),
  ])

  const pkgRows = (state.packages || []).length
    ? (state.packages || []).map((pkg) => {
        const counts = pkg.counts || {}
        const summary =
          pkg.kind === 'writing'
            ? `${counts.approved ?? 0}/${counts.total ?? 0} approved · ${counts.ready ?? 0} ready`
            : `${counts.completed ?? 0}/${counts.total ?? 0} completed · ${counts.ready ?? 0} ready`
        return el('div', { className: 'task-row' }, [
          el('div', { className: 'task-head' }, [
            el('span', { className: 'task-id', textContent: pkg.package_dir }),
            el('span', { className: 'pill', textContent: pkg.kind }),
          ]),
          el('div', { className: 'muted', textContent: pkg.error || summary }),
          el('div', { className: 'row-actions', style: 'margin-top:6px' }, [
            el('button', {
              className: 'btn btn-sm',
              textContent: 'Inspect Board',
              onClick: async () => {
                store.selectedPackageDir = pkg.package_dir
                store.tab = 'board'
                await refreshState()
              },
            }),
          ]),
        ])
      })
    : [el('div', { className: 'muted', textContent: 'No long-form writing or chunk-audit packages found in workspace.' })]

  const statusCard = el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: 'Runtime & Active Packages' }),
      el('span', { className: 'pill', textContent: `${(state.files || []).length} text files` }),
    ]),
    el('div', { className: 'muted', style: 'margin-bottom:8px' }, [
      `Skills: human-writing · fiction-craft · longform-studio | Deterministic rules: ${(state.rules || []).length}`,
    ]),
    el('div', { className: 'task-list' }, pkgRows),
  ])

  return el('div', { className: 'panel-grid' }, [configCard, statusCard])
}

function renderBoardTab() {
  const packages = store.state?.packages || []
  if (!packages.length) {
    return el('div', {
      className: 'card',
      textContent: 'No long-form packages detected yet. Run plan_long_form_writing or plan_long_form_audit to start a project.',
    })
  }

  const pkgSelect = el(
    'select',
    {
      onChange: async (ev) => {
        store.selectedPackageDir = ev.target.value
        await refreshState()
      },
    },
    packages.map((p) =>
      el('option', {
        value: p.package_dir,
        textContent: `${p.package_dir} (${p.kind})`,
        selected: p.package_dir === store.selectedPackageDir,
      }),
    ),
  )

  const detail = store.packageDetail
  if (!detail) {
    return el('div', { className: 'card' }, [
      el('div', { className: 'field' }, [el('label', { textContent: 'Select Package' }), pkgSelect]),
      el('div', { className: 'muted', textContent: 'Unable to load package details.' }),
    ])
  }

  const tasks = detail.tasks || []
  const doneCount =
    detail.kind === 'writing'
      ? tasks.filter((t) => t.status === 'approved').length
      : tasks.filter((t) => t.receipt_error === null).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  const taskNodes = tasks.map((task) => {
    const statusLabel = task.ready && task.status === 'pending' ? 'ready' : task.status
    const metaParts = []
    if (task.agent_id) metaParts.push(`agent: ${task.agent_id}`)
    if (task.lease_remaining_seconds !== undefined && task.lease_remaining_seconds !== null) {
      metaParts.push(formatLease(task.lease_remaining_seconds))
    }
    if (task.revisions) metaParts.push(`revisions: ${task.revisions}`)
    if (task.dependency_error) metaParts.push(`blocked: ${task.dependency_error}`)
    return el('div', { className: 'task-row' }, [
      el('div', { className: 'task-head' }, [
        el('span', { className: 'task-id', textContent: task.task_id }),
        el('span', { className: statusPillClass(statusLabel), textContent: statusLabel }),
      ]),
      metaParts.length ? el('div', { className: 'muted', textContent: metaParts.join(' · ') }) : null,
      task.preview
        ? el('pre', {
            className: 'muted',
            style: 'margin:6px 0 0;white-space:pre-wrap;font-family:var(--mono)',
            textContent: task.preview,
          })
        : null,
    ])
  })

  return el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: `Long-Form Board (${doneCount}/${tasks.length} complete · ${pct}%)` }),
      el('span', {
        className: detail.verification?.ready_for_assembly || detail.verification?.ready_for_reconciliation ? 'pill pill-ok' : 'pill',
        textContent:
          detail.verification?.ready_for_assembly || detail.verification?.ready_for_reconciliation
            ? 'Gate Passed'
            : 'Gate Open',
      }),
    ]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Package Directory' }), pkgSelect]),
    el('div', { className: 'progress-track' }, [el('div', { className: 'progress-fill', style: `width:${pct}%` })]),
    el('div', { className: 'task-list' }, taskNodes),
  ])
}

function renderHighlightedText(text, findings) {
  if (!text) return el('div', { className: 'muted', textContent: 'Run a check to preview highlighted findings.' })
  const container = el('div', { className: 'highlighted-doc' })
  const validSpans = (findings || [])
    .filter((f) => Number.isInteger(f.start) && Number.isInteger(f.end) && f.end > f.start && f.end <= text.length)
    .sort((a, b) => a.start - b.start)

  let cursor = 0
  for (const f of validSpans) {
    if (f.start < cursor) continue
    if (f.start > cursor) container.appendChild(document.createTextNode(text.slice(cursor, f.start)))
    container.appendChild(
      el('span', {
        className: `hl-${f.severity || 'medium'}`,
        title: `${f.rule_id}: ${f.message}`,
        textContent: text.slice(f.start, f.end),
      }),
    )
    cursor = f.end
  }
  if (cursor < text.length) container.appendChild(document.createTextNode(text.slice(cursor)))
  return container
}

async function executeLintCheck() {
  const text = store.lintInput
  if (!text.trim()) {
    setBanner('Paste draft text or load a file first.')
    return
  }
  store.busy = true
  render()
  try {
    const allow = store.state?.config?.allow || []
    const style = store.lintStyle || store.state?.config?.style || 'general'
    const [lintRes, statsRes] = await Promise.all([
      bridge.callTool('lint_text', { text, style, allow }),
      bridge.callTool('get_style_statistics', { text, style }),
    ])
    store.lintReport = lintRes
    store.statsReport = statsRes
    if (store.originalInput.trim()) {
      const [protRes, fidRes] = await Promise.all([
        bridge.callTool('verify_protected_content', { source_text: store.originalInput, candidate_text: text }),
        bridge.callTool('verify_fidelity', { source_text: store.originalInput, candidate_text: text }),
      ])
      store.protectionReport = protRes
      store.fidelityReport = fidRes
    } else {
      store.protectionReport = null
      store.fidelityReport = null
    }
    store.banner = ''
  } catch (err) {
    store.banner = `Check failed: ${err.message}`
  } finally {
    store.busy = false
    render()
  }
}

function renderLintTab() {
  const files = store.state?.files || []
  const styles = ['general', ...(store.state?.styles || [])]

  const filePicker = el(
    'select',
    {
      onChange: async (ev) => {
        if (!ev.target.value) return
        try {
          const data = await bridge.callTool('studio_read_file', { path: ev.target.value })
          store.lintInput = data.text || ''
          await executeLintCheck()
        } catch (err) {
          setBanner(err.message)
        }
      },
    },
    [el('option', { value: '', textContent: '-- Load workspace file --' }), ...files.map((f) => el('option', { value: f, textContent: f }))],
  )

  const stylePicker = el(
    'select',
    {
      onChange: (ev) => {
        store.lintStyle = ev.target.value
      },
    },
    styles.map((s) => el('option', { value: s, textContent: s, selected: (store.lintStyle || 'general') === s })),
  )

  const draftArea = el('textarea', {
    placeholder: 'Paste prose to lint and inspect...',
    onInput: (ev) => {
      store.lintInput = ev.target.value
    },
  })
  draftArea.value = store.lintInput

  const origArea = el('textarea', {
    style: 'min-height:70px',
    placeholder: 'Optional: paste original text to also verify protected literals and meaning fidelity...',
    onInput: (ev) => {
      store.originalInput = ev.target.value
    },
  })
  origArea.value = store.originalInput

  const findings = store.lintReport?.findings || []
  const findingsList = findings.length
    ? findings.map((f) =>
        el('div', { className: 'finding-item' }, [
          el('div', { className: 'task-head' }, [
            el('span', { className: 'task-id', textContent: `${f.rule_id} (${f.category})` }),
            el('div', { className: 'row-actions' }, [
              el('span', { className: statusPillClass(f.severity === 'high' ? 'blocked' : 'revise'), textContent: f.severity }),
              el('button', {
                className: 'btn btn-sm',
                textContent: '+ Allow',
                onClick: async () => {
                  try {
                    await bridge.callTool('studio_update_config', { toggle_allow_rule: f.rule_id })
                    await refreshState()
                    await executeLintCheck()
                  } catch (err) {
                    setBanner(err.message)
                  }
                },
              }),
            ]),
          ]),
          el('div', { textContent: f.message }),
          f.excerpt ? el('div', { className: 'muted', textContent: `Match: "${f.excerpt}" (L${f.line})` }) : null,
        ]),
      )
    : [el('div', { className: 'muted', textContent: store.lintReport ? 'No lint patterns matched.' : 'Run check to view findings.' })]

  const fidelityBox = store.fidelityReport
    ? el('div', { className: 'status-banner' }, [
        `Protected literals: ${store.protectionReport?.ok ? 'PASS' : 'CHECK'} · Fidelity: ${store.fidelityReport.status}`,
      ])
    : null

  return el('div', { className: 'panel-grid' }, [
    el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [el('span', { textContent: 'Input & Check Controls' })]),
      el('div', { className: 'field' }, [el('label', { textContent: 'Load File' }), filePicker]),
      el('div', { className: 'field' }, [el('label', { textContent: 'Style' }), stylePicker]),
      el('div', { className: 'field' }, [el('label', { textContent: 'Candidate / Draft Text' }), draftArea]),
      el('div', { className: 'field' }, [el('label', { textContent: 'Original Text (Optional)' }), origArea]),
      el('div', { className: 'row-actions' }, [
        el('button', { className: 'btn btn-primary', textContent: 'Run Deterministic Check', onClick: executeLintCheck }),
      ]),
      fidelityBox,
    ]),
    el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: `Highlights & Findings (${findings.length})` }),
        store.statsReport
          ? el('span', {
              className: 'pill',
              textContent: `CV=${store.statsReport.sentence_length_cv ?? '-'}`,
            })
          : null,
      ]),
      renderHighlightedText(store.lintInput, findings),
      el('div', { style: 'margin-top:10px' }, findingsList),
    ]),
  ])
}

function renderLedgerTab() {
  const ledger = store.state?.ledger
  const tally = store.state?.ballots_tally || { original: 0, candidate: 0, tie: 0, total: 0 }

  const ledgerCard = el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: 'Continuity Ledger Viewer' }),
      ledger?.counts
        ? el('span', {
            className: 'pill',
            textContent: `Confirmed ${ledger.counts.confirmed} · Pending ${ledger.counts.pending} · Conflicts ${ledger.counts.conflicts}`,
          })
        : null,
    ]),
    ledger?.text
      ? el('pre', { className: 'highlighted-doc', textContent: ledger.text })
      : el('div', {
          className: 'muted',
          textContent: ledger?.error || 'Set "context" in Overview (.humanwriting.json) to preview your continuity ledger here.',
        }),
  ])

  const abOrig = el('textarea', {
    style: 'min-height:80px',
    placeholder: 'Original passage...',
    onInput: (ev) => {
      store.abOriginal = ev.target.value
    },
  })
  abOrig.value = store.abOriginal

  const abCand = el('textarea', {
    style: 'min-height:80px',
    placeholder: 'Revised / humanized passage...',
    onInput: (ev) => {
      store.abCandidate = ev.target.value
    },
  })
  abCand.value = store.abCandidate

  const voteBar = store.abComparison
    ? el('div', { style: 'margin-top:10px' }, [
        el('div', { className: 'ab-grid' }, [
          el('div', {}, [el('strong', { textContent: 'Version A' }), el('div', { className: 'ab-box', textContent: store.abComparison.version_a })]),
          el('div', {}, [el('strong', { textContent: 'Version B' }), el('div', { className: 'ab-box', textContent: store.abComparison.version_b })]),
        ]),
        el('div', { className: 'row-actions', style: 'margin-top:10px' }, [
          ...['A', 'B', 'tie', 'insufficient-evidence'].map((verdict) =>
            el('button', {
              className: 'btn',
              textContent: verdict === 'A' ? 'Prefer A' : verdict === 'B' ? 'Prefer B' : verdict === 'tie' ? 'Tie' : 'Insufficient Evidence',
              onClick: async () => {
                try {
                  const res = await bridge.callTool('studio_record_ballot', {
                    comparison_id: store.abComparison.comparison_id,
                    verdict,
                  })
                  store.abReveal = res.ballot
                  store.abComparison = null
                  await refreshState()
                } catch (err) {
                  setBanner(err.message)
                }
              },
            }),
          ),
        ]),
      ])
    : null

  const revealBanner = store.abReveal
    ? el('div', { className: 'status-banner' }, [
        `Recorded verdict "${store.abReveal.verdict}" -> winner: ${store.abReveal.winner} (A=${store.abReveal.mapping.A}, B=${store.abReveal.mapping.B}).`,
      ])
    : null

  const abCard = el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: 'Blind A/B Evaluation' }),
      el('span', {
        className: 'pill',
        textContent: `Total ${tally.total} (Orig ${tally.original} · Rev ${tally.candidate} · Tie ${tally.tie})`,
      }),
    ]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Original' }), abOrig]),
    el('div', { className: 'field' }, [el('label', { textContent: 'Candidate' }), abCand]),
    el('button', {
      className: 'btn btn-primary',
      textContent: 'Start Blind A/B Pair',
      onClick: async () => {
        if (!store.abOriginal.trim() || !store.abCandidate.trim()) {
          setBanner('Provide both Original and Candidate texts.')
          return
        }
        try {
          store.abReveal = null
          store.abComparison = await bridge.callTool('studio_blind_compare', {
            original_text: store.abOriginal,
            candidate_text: store.abCandidate,
            style: store.state?.config?.style || 'fiction',
          })
          render()
        } catch (err) {
          setBanner(err.message)
        }
      },
    }),
    voteBar,
    revealBanner,
  ])

  return el('div', { className: 'panel-grid' }, [ledgerCard, abCard])
}

function render() {
  const root = document.getElementById('app')
  if (!root) return
  root.replaceChildren()

  const header = el('header', { className: 'studio-header' }, [
    el('div', { className: 'brand-row' }, [
      el('h1', { className: 'brand-title', textContent: 'Human Writing Studio' }),
      el('span', { className: 'pill pill-accent', textContent: bridge.mode }),
      store.state?.root_name ? el('span', { className: 'pill', textContent: store.state.root_name }) : null,
      store.state?.config?.style ? el('span', { className: 'pill pill-ok', textContent: store.state.config.style }) : null,
    ]),
    el('button', {
      className: 'btn btn-sm',
      textContent: store.busy ? 'Refreshing...' : 'Refresh',
      disabled: store.busy,
      onClick: refreshState,
    }),
  ])

  const tabs = [
    ['overview', 'Overview'],
    ['board', 'Long-Form Board'],
    ['lint', 'Lint & Fidelity'],
    ['ledger', 'Ledger & Blind A/B'],
  ]
  const tabBar = el(
    'nav',
    { className: 'tab-bar', role: 'tablist' },
    tabs.map(([id, label]) =>
      el('button', {
        className: 'tab-btn',
        role: 'tab',
        'aria-selected': String(store.tab === id),
        textContent: label,
        onClick: () => {
          store.tab = id
          render()
        },
      }),
    ),
  )

  let body
  if (store.tab === 'overview') body = renderOverviewTab()
  else if (store.tab === 'board') body = renderBoardTab()
  else if (store.tab === 'lint') body = renderLintTab()
  else body = renderLedgerTab()

  root.appendChild(header)
  root.appendChild(tabBar)
  if (store.banner) {
    root.appendChild(el('div', { className: 'status-banner', textContent: store.banner }))
  }
  root.appendChild(body)
}

async function boot() {
  bridge = new StudioBridge(hydrateFromPush)
  render()
  await bridge.init()
  await refreshState()
}

boot()
