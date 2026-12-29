import { I18N, LANGUAGES, GENRE_SECTOR_IDS, GENRE_SECTORS } from './i18n.js'
import { GENRE_SAMPLES, BLIND_AB_SAMPLES } from './samples.js'

const SUPPORTED_LANG_CODES = new Set(LANGUAGES.map((item) => item.code))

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

function brandIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '16')
  svg.setAttribute('height', '16')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '2')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p1.setAttribute('d', 'M12 19l7-7 3 3-7 7-3-3z')
  const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p2.setAttribute('d', 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z')
  const p3 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p3.setAttribute('d', 'M2 2l7.586 7.586')
  svg.appendChild(p1)
  svg.appendChild(p2)
  svg.appendChild(p3)
  return svg
}

function resolveRpcEndpoint(explicitEndpoint) {
  if (explicitEndpoint) return explicitEndpoint
  const path = window.location.pathname || '/'
  if (path.endsWith('/plugins/human-writing') || path.endsWith('/plugins/human-writing/')) {
    return '/plugins/human-writing/api/rpc'
  }
  return './api/rpc'
}

function detectInitialLang(explicitLang) {
  if (explicitLang && SUPPORTED_LANG_CODES.has(explicitLang.toLowerCase())) {
    return explicitLang.toLowerCase()
  }
  const params = new URLSearchParams(window.location.search || '')
  const q = (params.get('lang') || '').toLowerCase()
  if (SUPPORTED_LANG_CODES.has(q)) return q
  const nav = (navigator.language || '').toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('es')) return 'es'
  if (nav.startsWith('fr')) return 'fr'
  if (nav.startsWith('pt')) return 'pt'
  if (nav.startsWith('ja')) return 'ja'
  if (nav.startsWith('ko')) return 'ko'
  if (nav.startsWith('tr')) return 'tr'
  return 'en'
}

function detectInitialTheme(explicitTheme) {
  if (explicitTheme === 'light' || explicitTheme === 'dark') return explicitTheme
  const params = new URLSearchParams(window.location.search || '')
  const q = params.get('theme')
  if (q === 'light' || q === 'dark') return q
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getSectorSample(lang, styleId) {
  const dict = GENRE_SAMPLES[lang] || GENRE_SAMPLES.en
  return dict[styleId] || dict.fiction || ''
}

function getBlindAbSample(lang) {
  return BLIND_AB_SAMPLES[lang] || BLIND_AB_SAMPLES.en
}

class StudioBridge {
  constructor(options) {
    const {
      explicitModeKey,
      rpcEndpoint,
      enableMcpApp = true,
      createMcpApp = null,
      getExtraHeaders = null,
      onPushResult,
      onThemeChange,
    } = options
    const hostParam = new URLSearchParams(window.location.search || '').get('host')
    if (explicitModeKey) this.modeKey = explicitModeKey
    else if (hostParam === 'antigravity') this.modeKey = 'modeMcp'
    else if (hostParam === 'dsh') this.modeKey = 'modeDsh'
    else if (hostParam === 'opencode') this.modeKey = 'modeOpencode'
    else this.modeKey = (window.location.pathname || '').includes('/plugins/human-writing') ? 'modeDsh' : 'modeWeb'

    this.rpcEndpoint = resolveRpcEndpoint(rpcEndpoint)
    this.enableMcpApp = enableMcpApp
    this.createMcpApp = createMcpApp
    this.getExtraHeaders = getExtraHeaders
    this.mcpApp = null
    this.rpcId = 0
    this.onPushResult = onPushResult
    this.onThemeChange = onThemeChange
  }

  async init() {
    if (!this.enableMcpApp || typeof this.createMcpApp !== 'function') return
    const mcp = this.createMcpApp()
    if (!mcp || !mcp.App) return
    const { App, applyDocumentTheme, applyHostStyleVariables } = mcp
    const app = new App({ name: 'Human Writing Studio', version: '0.20.1' }, {})
    app.ontoolinput = () => {}
    app.ontoolresult = (result) => {
      if (result && result.structuredContent) {
        this.onPushResult(result.structuredContent)
      }
    }
    app.onhostcontextchanged = (ctx) => {
      if (ctx?.theme) {
        applyDocumentTheme?.(ctx.theme)
        this.onThemeChange?.(ctx.theme === 'dark' ? 'dark' : 'light')
      }
      if (ctx?.styles?.variables) applyHostStyleVariables?.(ctx.styles.variables)
    }

    if (window.parent !== window) {
      try {
        await Promise.race([
          app.connect(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('MCP App handshake timeout')), 1200)),
        ])
        this.mcpApp = app
        this.modeKey = 'modeMcp'
        const ctx = app.getHostContext()
        if (ctx?.theme) {
          applyDocumentTheme?.(ctx.theme)
          this.onThemeChange?.(ctx.theme === 'dark' ? 'dark' : 'light', true)
        }
        if (ctx?.styles?.variables) applyHostStyleVariables?.(ctx.styles.variables)
      } catch {
        // Fall back to HTTP RPC when hosted outside an MCP App iframe.
      }
    }
  }

  async callTool(name, args = {}) {
    let result
    if (this.mcpApp) {
      result = await this.mcpApp.callServerTool({ name, arguments: args })
    } else {
      const extraHeaders = typeof this.getExtraHeaders === 'function' ? this.getExtraHeaders() : {}
      const resp = await fetch(this.rpcEndpoint, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          ...extraHeaders,
        },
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

export function mountStudio(rootElement, options = {}) {
  if (!rootElement) throw new Error('mountStudio requires a target element')
  const themeTarget = options.themeTarget || document.documentElement
  const surface = options.surface || 'standalone'
  const urlParams = new URLSearchParams(window.location.search || '')
  const initialTab = options.initialTab || urlParams.get('tab')
  const initialStyle = options.initialStyle || urlParams.get('style') || ''
  const initialLoadSample = options.initialSample ?? (urlParams.get('sample') === '1')
  const initialAbSample = options.initialAbSample ?? (urlParams.get('abSample') === '1')
  const initialView = options.initialView || urlParams.get('view')

  if (rootElement.dataset) rootElement.dataset.surface = surface
  if (themeTarget && themeTarget !== rootElement && themeTarget.dataset) {
    themeTarget.dataset.surface = surface
  }

  let disposed = false

  const store = {
    lang: detectInitialLang(options.initialLang),
    theme: detectInitialTheme(options.initialTheme),
    tab: ['overview', 'board', 'lint', 'ledger'].includes(initialTab) ? initialTab : 'lint',
    lintView: ['anchors', 'voice'].includes(initialView) ? initialView : 'inline',
    state: null,
    selectedPackageDir: '',
    packageDetail: null,
    selectedFilePath: urlParams.get('file') || '',
    lintInput: '',
    originalInput: '',
    lintStyle: GENRE_SECTOR_IDS.includes(initialStyle) ? initialStyle : '',
    usingSample: initialLoadSample,
    lintReport: null,
    anchorReport: null,
    voiceReport: null,
    statsReport: null,
    protectionReport: null,
    fidelityReport: null,
    abOriginal: '',
    abCandidate: '',
    abBrief: '',
    abComparison: null,
    abReveal: null,
    sessionContext: normalizeSessionContext(options.initialSessionContext),
    manualSessionId: '',
    banner: '',
    busy: false,
  }

  function normalizeSessionContext(raw) {
    const src = raw && typeof raw === 'object' ? raw : {}
    const sessions = Array.isArray(src.sessions)
      ? src.sessions
          .filter((item) => item && typeof item.id === 'string' && item.id)
          .map((item) => ({
            id: item.id,
            title: String(item.title || item.id),
            cwd: typeof item.cwd === 'string' ? item.cwd : '',
          }))
      : []
    return {
      sessionId: typeof src.sessionId === 'string' ? src.sessionId : '',
      sessionTitle: typeof src.sessionTitle === 'string' ? src.sessionTitle : '',
      workspaceRoot: typeof src.workspaceRoot === 'string' ? src.workspaceRoot : '',
      sessions,
    }
  }

  function getActiveSession() {
    const ctx = store.sessionContext
    if (store.manualSessionId && ctx.sessions.length) {
      const manual = ctx.sessions.find((s) => s.id === store.manualSessionId)
      if (manual) {
        return {
          sessionId: manual.id,
          sessionTitle: manual.title,
          workspaceRoot: manual.cwd || ctx.workspaceRoot,
        }
      }
    }
    return {
      sessionId: ctx.sessionId,
      sessionTitle: ctx.sessionTitle,
      workspaceRoot: ctx.workspaceRoot,
    }
  }

  function buildSessionHeaders() {
    const active = getActiveSession()
    const headers = {}
    if (active.sessionId) {
      headers['X-DSH-Session-Id'] = encodeURIComponent(active.sessionId)
    }
    if (active.workspaceRoot) {
      headers['X-DSH-Workspace-Root-Encoded'] = encodeURIComponent(active.workspaceRoot)
      if (/^[\x20-\x7e]+$/.test(active.workspaceRoot)) {
        headers['X-DSH-Workspace-Root'] = active.workspaceRoot
      }
    }
    return headers
  }

  function applyThemeAttr(theme) {
    themeTarget?.setAttribute('data-theme', theme)
  }

  function t(key) {
    const dict = I18N[store.lang] || I18N.en
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key]
    if (Object.prototype.hasOwnProperty.call(I18N.en, key)) return I18N.en[key]
    return key
  }

  function setBanner(msg) {
    store.banner = msg
    render()
  }

  function formatLease(seconds) {
    if (seconds === null || seconds === undefined) return ''
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${t('leasePrefix')}${mins}${t('leaseMin')}${secs}${t('leaseSec')}`.trim()
  }

  function statusPillClass(status) {
    if (status === 'approved' || status === 'submitted' || status === 'pass') return 'pill pill-ok'
    if (status === 'claimed' || status === 'ready') return 'pill pill-accent'
    if (status === 'revise' || status === 'expired') return 'pill pill-warn'
    if (status === 'blocked' || status === 'error') return 'pill pill-danger'
    return 'pill'
  }

  function statusLabelText(status) {
    const map = {
      ready: t('statusReady'),
      revise: t('statusRevise'),
      blocked: t('statusBlocked'),
      claimed: t('statusClaimed'),
      submitted: t('statusSubmitted'),
      pending: t('statusPending'),
      approved: t('statusApproved'),
      pass: t('statusPass'),
    }
    return map[status] || status
  }

  const bridge = new StudioBridge({
    explicitModeKey: options.hostMode,
    rpcEndpoint: options.rpcEndpoint,
    enableMcpApp: options.enableMcpApp !== false,
    createMcpApp: options.createMcpApp || null,
    getExtraHeaders: buildSessionHeaders,
    onPushResult: hydrateFromPush,
    onThemeChange: (nextTheme, silent) => {
      store.theme = nextTheme
      applyThemeAttr(store.theme)
      if (!silent) render()
    },
  })

  function hydrateFromPush(sc) {
    if (disposed) return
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

  async function refreshState() {
    if (disposed) return
    store.busy = true
    render()
    try {
      const state = await bridge.callTool('studio_get_state', {})
      if (disposed) return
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
      if (disposed) return
      if (initialLoadSample && !store.lintInput) {
        store.lintInput = getSectorSample(store.lang, store.lintStyle)
        store.usingSample = true
      } else if (!store.lintInput && (store.selectedFilePath || state.files?.length)) {
        const targetFile = store.selectedFilePath || state.files.find((f) => f.endsWith('.md')) || state.files[0]
        if (targetFile) {
          try {
            const data = await bridge.callTool('studio_read_file', { path: targetFile })
            if (disposed) return
            store.selectedFilePath = targetFile
            store.lintInput = data.text || ''
            store.usingSample = false
          } catch {
            // Optional auto-preload failure does not block Studio.
          }
        }
      }
      if (initialAbSample && !store.abOriginal && !store.abCandidate) {
        const ab = getBlindAbSample(store.lang)
        store.abOriginal = ab.original
        store.abCandidate = ab.candidate
      }
      store.banner = ''
    } catch (err) {
      if (disposed) return
      store.banner = err.message
    } finally {
      if (!disposed) {
        store.busy = false
        render()
      }
    }
  }

  async function executeLintCheck() {
    if (disposed) return
    const text = store.lintInput
    if (!text.trim()) {
      setBanner(t('pasteNeedText'))
      return
    }
    store.busy = true
    render()
    try {
      const allow = store.state?.config?.allow || []
      const style = store.lintStyle || store.state?.config?.style || 'fiction'
      const [anchorRes, voiceRes, statsRes] = await Promise.all([
        bridge.callTool('check_narrative_anchors', { text, style, allow }),
        bridge.callTool('check_dialogue_voice', { text, style, allow }),
        bridge.callTool('get_style_statistics', { text, style }),
      ])
      if (disposed) return
      store.anchorReport = anchorRes
      store.voiceReport = voiceRes
      store.lintReport = anchorRes.lint
      store.statsReport = statsRes
      if (store.originalInput.trim()) {
        const [protRes, fidRes] = await Promise.all([
          bridge.callTool('verify_protected_content', { source_text: store.originalInput, candidate_text: text }),
          bridge.callTool('verify_fidelity', { source_text: store.originalInput, candidate_text: text }),
        ])
        if (disposed) return
        store.protectionReport = protRes
        store.fidelityReport = fidRes
      } else {
        store.protectionReport = null
        store.fidelityReport = null
      }
      store.banner = ''
    } catch (err) {
      if (disposed) return
      store.banner = err.message
    } finally {
      if (!disposed) {
        store.busy = false
        render()
      }
    }
  }

  function renderOverviewTab() {
    const state = store.state
    if (!state) return el('div', { className: 'card', textContent: t('refreshing') })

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
      placeholder: 'ledger.md',
    })

    const allowChips = el(
      'div',
      { className: 'chip-list' },
      (cfg.allow || []).length
        ? (cfg.allow || []).map((ruleId) =>
            el('span', { className: 'chip' }, [
              ruleId,
              el('button', {
                title: ruleId,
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
        : [el('span', { className: 'muted', textContent: t('noAllowed') })],
    )

    const sessionOptions = store.sessionContext.sessions || []
    const activeSession = getActiveSession()
    const sessionSwitcher = sessionOptions.length
      ? el('div', { className: 'field' }, [
          el('label', { textContent: t('activeSessionLabel') }),
          el(
            'select',
            {
              onChange: async (ev) => {
                store.manualSessionId = ev.target.value
                store.selectedFilePath = ''
                store.selectedPackageDir = ''
                store.packageDetail = null
                if (!store.usingSample) store.lintInput = ''
                await refreshState()
              },
            },
            [
              ...(store.sessionContext.sessionId &&
              !sessionOptions.some((s) => s.id === store.sessionContext.sessionId)
                ? [
                    el('option', {
                      value: '',
                      textContent: store.sessionContext.sessionTitle || store.sessionContext.sessionId,
                      selected: !store.manualSessionId,
                    }),
                  ]
                : []),
              ...sessionOptions.map((item) =>
                el('option', {
                  value: item.id,
                  textContent: item.cwd ? `${item.title} (${item.cwd})` : item.title,
                  selected: activeSession.sessionId === item.id,
                }),
              ),
            ],
          ),
        ])
      : null

    const configCard = el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('overviewConfigTitle') }),
        el('span', {
          className: state.config_path ? 'pill pill-ok' : 'pill',
          textContent: state.config_path ? t('configActive') : t('configUnset'),
        }),
      ]),
      state.config_error ? el('div', { className: 'status-banner', textContent: state.config_error }) : null,
      sessionSwitcher,
      el('div', { className: 'field' }, [el('label', { textContent: t('defaultStyle') }), styleSelect]),
      el('div', { className: 'field' }, [el('label', { textContent: t('docType') }), docTypeSelect]),
      el('div', { className: 'field' }, [el('label', { textContent: t('contextPath') }), contextInput]),
      el('div', { className: 'field' }, [el('label', { textContent: t('allowedRules') }), allowChips]),
      el('div', { className: 'row-actions' }, [
        el('button', {
          className: 'btn btn-primary',
          textContent: t('saveDefaults'),
          onClick: async () => {
            try {
              await bridge.callTool('studio_update_config', {
                style: styleSelect.value,
                document_type: docTypeSelect.value,
                context: contextInput.value,
              })
              await refreshState()
              setBanner(t('savedDefaults'))
            } catch (err) {
              setBanner(err.message)
            }
          },
        }),
      ]),
    ])

    const pkgRows = (state.packages || []).length
      ? (state.packages || []).map((pkg) => {
          const counts = pkg.counts || {}
          const done = pkg.kind === 'writing' ? (counts.approved ?? 0) : (counts.completed ?? 0)
          return el('div', { className: 'task-row' }, [
            el('div', { className: 'task-head' }, [
              el('span', { className: 'task-id', textContent: pkg.package_dir }),
              el('div', { className: 'metric-strip' }, [
                el('span', { className: 'pill pill-accent', textContent: pkg.kind }),
                el('span', { className: 'pill pill-ok', textContent: `${done}/${counts.total ?? 0}` }),
                el('span', { className: 'pill', textContent: `ready ${counts.ready ?? 0}` }),
              ]),
            ]),
            pkg.error ? el('div', { className: 'muted', textContent: pkg.error }) : null,
            el('div', { className: 'row-actions', style: 'margin-top:8px' }, [
              el('button', {
                className: 'btn btn-sm',
                textContent: t('inspectBoard'),
                onClick: async () => {
                  store.selectedPackageDir = pkg.package_dir
                  store.tab = 'board'
                  await refreshState()
                },
              }),
            ]),
          ])
        })
      : [el('div', { className: 'muted', textContent: t('noPackages') })]

    const statusCard = el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('runtimeTitle') }),
        el('div', { className: 'metric-strip' }, [
          el('span', { className: 'pill', textContent: `${(state.files || []).length} ${t('filesCount')}` }),
          el('span', { className: 'pill pill-accent', textContent: `${(state.rules || []).length} ${t('rulesCount')}` }),
        ]),
      ]),
      el('div', { className: 'chip-list', style: 'margin-bottom:12px' }, [
        el('span', { className: 'pill pill-ok', textContent: 'human-writing' }),
        el('span', { className: 'pill pill-ok', textContent: 'fiction-craft' }),
        el('span', { className: 'pill pill-ok', textContent: 'longform-studio' }),
      ]),
      el('div', { className: 'muted', style: 'margin-bottom:10px', textContent: t('skillsLabel') }),
      el('div', { className: 'task-list' }, pkgRows),
    ])

    return el('div', { className: 'panel-grid' }, [configCard, statusCard])
  }

  function renderBoardTab() {
    const packages = store.state?.packages || []
    if (!packages.length) {
      return el('div', { className: 'card', textContent: t('boardEmpty') })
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
        el('div', { className: 'field' }, [el('label', { textContent: t('packageDir') }), pkgSelect]),
      ])
    }

    const tasks = detail.tasks || []
    const doneCount =
      detail.kind === 'writing'
        ? tasks.filter((tItem) => tItem.status === 'approved' || tItem.status === 'submitted').length
        : tasks.filter((tItem) => tItem.receipt_error === null).length
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

    const taskNodes = tasks.map((task) => {
      const statusLabel = task.ready && task.status === 'pending' ? 'ready' : task.status
      return el('div', { className: 'task-row' }, [
        el('div', { className: 'task-head' }, [
          el('span', { className: 'task-id', textContent: task.task_id }),
          el('div', { className: 'metric-strip' }, [
            task.agent_id ? el('span', { className: 'pill', textContent: task.agent_id }) : null,
            task.lease_remaining_seconds !== undefined && task.lease_remaining_seconds !== null
              ? el('span', { className: 'pill pill-warn', textContent: formatLease(task.lease_remaining_seconds) })
              : null,
            task.revisions ? el('span', { className: 'pill', textContent: `rev ${task.revisions}` }) : null,
            el('span', { className: statusPillClass(statusLabel), textContent: statusLabelText(statusLabel) }),
          ]),
        ]),
        task.dependency_error ? el('div', { className: 'muted', textContent: task.dependency_error }) : null,
        task.preview
          ? el('div', {
              className: 'anchor-excerpt',
              style: 'margin-top:6px;margin-bottom:0',
              textContent: task.preview,
            })
          : null,
      ])
    })

    const gateReady = detail.verification?.ready_for_assembly || detail.verification?.ready_for_reconciliation
    return el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('boardTitle') }),
        el('div', { className: 'metric-strip' }, [
          el('span', { className: 'pill pill-accent', textContent: `${doneCount}/${tasks.length} (${pct}%)` }),
          el('span', {
            className: gateReady ? 'pill pill-ok' : 'pill',
            textContent: gateReady ? t('gatePassed') : t('gateOpen'),
          }),
        ]),
      ]),
      el('div', { className: 'field' }, [el('label', { textContent: t('packageDir') }), pkgSelect]),
      el('div', { className: 'progress-track' }, [el('div', { className: 'progress-fill', style: `width:${pct}%` })]),
      el('div', { className: 'task-list' }, taskNodes),
    ])
  }

  function renderHighlightedText(text, findings) {
    if (!text) return el('div', { className: 'muted', textContent: t('runPromptHint') })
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

  function renderAnchorMap() {
    const anchorData = store.anchorReport
    if (!anchorData || !anchorData.paragraphs?.length) {
      return el('div', { className: 'muted', textContent: t('runPromptHint') })
    }

    const fixDict = t('fixAdvice') || {}
    const fixCodes = anchorData.summary?.recommended_fix_codes || []
    const fixes = fixCodes.length
      ? fixCodes.map((code) => fixDict[code] || code)
      : anchorData.summary?.recommended_fixes || []

    const fixPanel = fixes.length
      ? el('div', { className: 'fix-box' }, [
          el('strong', { textContent: t('fixGuideTitle') }),
          el(
            'ul',
            { className: 'fix-list' },
            fixes.map((item) => el('li', { textContent: item })),
          ),
        ])
      : null

    const anchorLabels = t('anchorLabels') || {}
    const rows = anchorData.paragraphs.map((p) => {
      const flagged = p.status === 'flagged'
      const anchorText = (p.anchor_code && anchorLabels[p.anchor_code]) || p.subject_anchor
      const settingText = p.setting_cue_raw !== undefined
        ? (p.setting_cue_raw || t('settingInherited'))
        : p.setting_cue
      const timeText = p.time_cue_raw !== undefined
        ? (p.time_cue_raw || t('timeUnmarked'))
        : p.time_cue
      return el('div', { className: flagged ? 'anchor-row anchor-row-flagged' : 'anchor-row' }, [
        el('div', { className: 'task-head' }, [
          el('span', { className: 'task-id', textContent: `${t('paraPrefix')}${p.index}${t('paraSuffix')} L${p.line}` }),
          el('div', { className: 'metric-strip' }, [
            el('span', { className: flagged ? 'pill pill-warn' : 'pill pill-ok', textContent: anchorText }),
            el('span', { className: 'pill', textContent: `${t('settingLabel')}: ${settingText}` }),
            el('span', { className: 'pill', textContent: `${t('timeLabel')}: ${timeText}` }),
          ]),
        ]),
        el('div', { className: 'anchor-excerpt', textContent: p.excerpt }),
        p.findings?.length
          ? el(
              'div',
              { className: 'chip-list' },
              p.findings.map((f) => el('span', { className: 'pill pill-danger', textContent: f.rule_id })),
            )
          : null,
      ])
    })

    return el('div', {}, [el('div', { className: 'task-list' }, rows), fixPanel])
  }

  function renderVoiceTrack() {
    const voiceData = store.voiceReport
    if (!voiceData) {
      return el('div', { className: 'muted', textContent: t('runPromptHint') })
    }
    const turns = voiceData.turns || []
    if (!turns.length) {
      return el('div', { className: 'muted', textContent: t('voiceEmpty') })
    }

    const fixDict = t('fixAdvice') || {}
    const fixCodes = voiceData.summary?.recommended_fix_codes || []
    const fixPanel = fixCodes.length
      ? el('div', { className: 'fix-box' }, [
          el('strong', { textContent: t('fixGuideTitle') }),
          el(
            'ul',
            { className: 'fix-list' },
            fixCodes.map((item) => el('li', { textContent: fixDict[item] || item })),
          ),
        ])
      : null

    const voiceLabels = t('voiceLabels') || {}
    const rows = turns.map((turn) => {
      const flagged = turn.status === 'flagged'
      const label = (turn.voice_code && voiceLabels[turn.voice_code]) || turn.voice_code
      return el('div', { className: flagged ? 'anchor-row anchor-row-flagged' : 'anchor-row' }, [
        el('div', { className: 'task-head' }, [
          el('span', { className: 'task-id', textContent: `${t('voiceTurnPrefix')}${turn.index}${t('voiceTurnSuffix')} L${turn.line} (${turn.length})` }),
          el('div', { className: 'metric-strip' }, [
            el('span', { className: flagged ? 'pill pill-warn' : 'pill pill-ok', textContent: label }),
            el('span', { className: turn.has_spoken_marker ? 'pill pill-ok' : 'pill', textContent: turn.has_spoken_marker ? t('voiceMarkerYes') : t('voiceMarkerNo') }),
            el('span', { className: turn.has_emotion_punct ? 'pill pill-ok' : 'pill', textContent: turn.has_emotion_punct ? t('voicePunctYes') : t('voicePunctNo') }),
          ]),
        ]),
        el('div', { className: 'anchor-excerpt', textContent: turn.excerpt }),
        turn.findings?.length
          ? el(
              'div',
              { className: 'chip-list' },
              turn.findings.map((f) => el('span', { className: 'pill pill-danger', textContent: f.rule_id })),
            )
          : null,
      ])
    })

    return el('div', {}, [el('div', { className: 'task-list' }, rows), fixPanel])
  }

  function renderLintTab() {
    const files = store.state?.files || []
    const sectorMap = GENRE_SECTORS[store.lang] || GENRE_SECTORS.en
    const activeStyle = store.lintStyle || store.state?.config?.style || 'fiction'
    const extraStyles = (store.state?.styles || []).filter((s) => !GENRE_SECTOR_IDS.includes(s))
    const styles = [...GENRE_SECTOR_IDS, ...extraStyles]

    const sectorDeck = el('div', { className: 'card sector-deck' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('sectorDeckTitle') }),
        el('div', { className: 'row-actions' }, [
          el('button', {
            className: 'btn btn-sm btn-primary',
            textContent: t('loadSampleBtn'),
            onClick: async () => {
              store.lintInput = getSectorSample(store.lang, activeStyle)
              store.usingSample = true
              await executeLintCheck()
            },
          }),
          el('button', {
            className: 'btn btn-sm',
            textContent: t('clearPasteBtn'),
            onClick: () => {
              store.lintInput = ''
              store.usingSample = false
              store.lintReport = null
              store.anchorReport = null
              store.voiceReport = null
              store.statsReport = null
              store.banner = ''
              render()
            },
          }),
        ]),
      ]),
      el(
        'div',
        { className: 'sector-grid', role: 'group', 'aria-label': t('sectorDeckTitle') },
        GENRE_SECTOR_IDS.map((id) => {
          const meta = sectorMap[id] || { title: id, desc: '' }
          const pressed = activeStyle === id
          return el('button', {
            className: 'sector-card',
            type: 'button',
            'aria-pressed': String(pressed),
            'data-sector': id,
            onClick: async () => {
              store.lintStyle = id
              if (store.usingSample || !store.lintInput.trim()) {
                store.lintInput = getSectorSample(store.lang, id)
                store.usingSample = true
                await executeLintCheck()
              } else {
                await executeLintCheck()
              }
            },
          }, [
            el('span', { className: 'sector-card-title', textContent: meta.title }),
            el('span', { className: 'sector-card-desc', textContent: meta.desc }),
          ])
        }),
      ),
    ])

    const filePicker = el(
      'select',
      {
        onChange: async (ev) => {
          if (!ev.target.value) return
          try {
            store.selectedFilePath = ev.target.value
            const data = await bridge.callTool('studio_read_file', { path: ev.target.value })
            store.lintInput = data.text || ''
            store.usingSample = false
            await executeLintCheck()
          } catch (err) {
            setBanner(err.message)
          }
        },
      },
      [
        el('option', { value: '', textContent: t('selectFilePlaceholder') }),
        ...files.map((f) => el('option', { value: f, textContent: f, selected: store.selectedFilePath === f })),
      ],
    )

    const stylePicker = el(
      'select',
      {
        onChange: (ev) => {
          store.lintStyle = ev.target.value
          render()
        },
      },
      styles.map((s) =>
        el('option', {
          value: s,
          textContent: sectorMap[s]?.title ? `${sectorMap[s].title} (${s})` : s,
          selected: activeStyle === s,
        }),
      ),
    )

    const draftArea = el('textarea', {
      className: 'prose-textarea',
      placeholder: t('candidatePlaceholder'),
      onInput: (ev) => {
        store.lintInput = ev.target.value
        store.usingSample = false
      },
    })
    draftArea.value = store.lintInput

    const origArea = el('textarea', {
      style: 'min-height:76px',
      placeholder: t('origPlaceholder'),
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
                  textContent: t('allowBtn'),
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
            f.excerpt ? el('div', { className: 'muted', style: 'margin-top:4px', textContent: `L${f.line}: "${f.excerpt}"` }) : null,
          ]),
        )
      : [el('div', { className: 'muted', textContent: store.lintReport ? t('noFindings') : t('runPromptHint') })]

    const fidelityBox = store.fidelityReport
      ? el('div', { className: 'metric-strip', style: 'margin-top:10px' }, [
          el('span', {
            className: store.protectionReport?.ok ? 'pill pill-ok' : 'pill pill-danger',
            textContent: `${t('literalsLabel')} ${store.protectionReport?.ok ? t('statusPass') : 'CHECK'}`,
          }),
          el('span', { className: 'pill pill-accent', textContent: `${t('fidelityLabel')} ${store.fidelityReport.status}` }),
        ])
      : null

    const viewToggle = el('div', { className: 'segmented' }, [
      el('button', {
        className: 'segmented-btn',
        'aria-pressed': String(store.lintView === 'inline'),
        textContent: t('viewInline'),
        onClick: () => {
          store.lintView = 'inline'
          render()
        },
      }),
      el('button', {
        className: 'segmented-btn',
        'aria-pressed': String(store.lintView === 'anchors'),
        textContent: t('viewAnchors'),
        onClick: () => {
          store.lintView = 'anchors'
          render()
        },
      }),
      el('button', {
        className: 'segmented-btn',
        'aria-pressed': String(store.lintView === 'voice'),
        textContent: t('viewVoice'),
        onClick: () => {
          store.lintView = 'voice'
          render()
        },
      }),
    ])

    const scorePills = []
    if (store.lintReport) {
      scorePills.push(
        el('span', {
          className: findings.length ? 'pill pill-warn' : 'pill pill-ok',
          textContent: `${t('scoreWord')} ${store.lintReport.score} (${store.lintReport.label})`,
        }),
      )
    }
    if (store.statsReport) {
      scorePills.push(
        el('span', {
          className: 'pill',
          textContent: `CV ${store.statsReport.sentence_length_cv ?? '-'}`,
        }),
      )
    }
    if (store.anchorReport?.summary) {
      scorePills.push(
        el('span', {
          className: store.anchorReport.summary.flagged_count ? 'pill pill-warn' : 'pill pill-ok',
          textContent: `${t('anchoredBadge')} ${store.anchorReport.summary.anchored_count}/${store.anchorReport.summary.total_paragraphs}`,
        }),
      )
    }

    return el('div', {}, [
      sectorDeck,
      el('div', { className: 'panel-grid' }, [
        el('div', { className: 'card' }, [
          el('div', { className: 'card-title' }, [el('span', { textContent: t('lintInputTitle') })]),
          el('div', { className: 'field' }, [el('label', { textContent: t('loadFile') }), filePicker]),
          el('div', { className: 'field' }, [el('label', { textContent: t('styleLabel') }), stylePicker]),
          el('div', { className: 'field' }, [
            el('label', { textContent: t('candidateLabel') }),
            draftArea,
            el('div', { className: 'paste-hint-bar', textContent: t('pasteHint') }),
          ]),
          el('div', { className: 'field' }, [el('label', { textContent: t('origLabel') }), origArea]),
          el('div', { className: 'row-actions' }, [
            el('button', { className: 'btn btn-primary', textContent: t('runCheck'), onClick: executeLintCheck }),
          ]),
          fidelityBox,
        ]),
        el('div', { className: 'card' }, [
          el('div', { className: 'card-title' }, [
            el('span', { textContent: `${t('highlightsTitle')} (${findings.length})` }),
            el('div', { className: 'row-actions' }, [...scorePills, viewToggle]),
          ]),
          store.lintView === 'anchors'
            ? renderAnchorMap()
            : store.lintView === 'voice'
              ? renderVoiceTrack()
              : renderHighlightedText(store.lintInput, findings),
          el('div', { className: 'task-list', style: 'margin-top:12px' }, findingsList),
        ]),
      ]),
    ])
  }

  function renderLedgerTab() {
    const ledger = store.state?.ledger
    const tally = store.state?.ballots_tally || { original: 0, candidate: 0, tie: 0, total: 0 }

    const ledgerCard = el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('ledgerTitle') }),
        ledger?.counts
          ? el('div', { className: 'metric-strip' }, [
              el('span', { className: 'pill pill-ok', textContent: `${t('confirmed')} ${ledger.counts.confirmed}` }),
              el('span', { className: 'pill pill-warn', textContent: `${t('pending')} ${ledger.counts.pending}` }),
              el('span', { className: 'pill pill-danger', textContent: `${t('conflicts')} ${ledger.counts.conflicts}` }),
            ])
          : null,
      ]),
      ledger?.text
        ? el('pre', { className: 'highlighted-doc', textContent: ledger.text })
        : el('div', { className: 'muted', textContent: ledger?.error || t('ledgerEmpty') }),
    ])

    const abOrig = el('textarea', {
      className: 'prose-textarea',
      style: 'min-height:86px',
      placeholder: t('abOriginal'),
      onInput: (ev) => {
        store.abOriginal = ev.target.value
      },
    })
    abOrig.value = store.abOriginal

    const abCand = el('textarea', {
      className: 'prose-textarea',
      style: 'min-height:86px',
      placeholder: t('abCandidate'),
      onInput: (ev) => {
        store.abCandidate = ev.target.value
      },
    })
    abCand.value = store.abCandidate

    const voteBar = store.abComparison
      ? el('div', { style: 'margin-top:12px' }, [
          el('div', { className: 'ab-grid' }, [
            el('div', {}, [el('strong', { textContent: t('versionA') }), el('div', { className: 'ab-box', textContent: store.abComparison.version_a })]),
            el('div', {}, [el('strong', { textContent: t('versionB') }), el('div', { className: 'ab-box', textContent: store.abComparison.version_b })]),
          ]),
          el('div', { className: 'row-actions', style: 'margin-top:10px' }, [
            ...['A', 'B', 'tie', 'insufficient-evidence'].map((verdict) =>
              el('button', {
                className: 'btn',
                textContent:
                  verdict === 'A'
                    ? t('preferA')
                    : verdict === 'B'
                      ? t('preferB')
                      : verdict === 'tie'
                        ? t('tieBtn')
                        : t('insufficientBtn'),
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
      ? el('div', { className: 'status-banner', style: 'margin-top:10px' }, [
          `Recorded verdict "${store.abReveal.verdict}" -> winner: ${store.abReveal.winner} (A=${store.abReveal.mapping.A}, B=${store.abReveal.mapping.B}).`,
        ])
      : null

    const abCard = el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [
        el('span', { textContent: t('abTitle') }),
        el('div', { className: 'metric-strip' }, [
          el('span', { className: 'pill', textContent: `${t('totalVotes')} ${tally.total}` }),
          el('span', { className: 'pill pill-ok', textContent: `${t('candWins')} ${tally.candidate}` }),
          el('span', { className: 'pill', textContent: `${t('origWins')} ${tally.original}` }),
        ]),
      ]),
      el('div', { className: 'field' }, [el('label', { textContent: t('abOriginal') }), abOrig]),
      el('div', { className: 'field' }, [el('label', { textContent: t('abCandidate') }), abCand]),
      el('div', { className: 'row-actions' }, [
        el('button', {
          className: 'btn btn-primary',
          textContent: t('startBlind'),
          onClick: async () => {
            if (!store.abOriginal.trim() || !store.abCandidate.trim()) {
              setBanner(t('pasteNeedPair'))
              return
            }
            try {
              store.abReveal = null
              store.abComparison = await bridge.callTool('studio_blind_compare', {
                original_text: store.abOriginal,
                candidate_text: store.abCandidate,
                style: store.lintStyle || store.state?.config?.style || 'fiction',
              })
              render()
            } catch (err) {
              setBanner(err.message)
            }
          },
        }),
        el('button', {
          className: 'btn',
          textContent: t('loadAbSampleBtn'),
          onClick: () => {
            const ab = getBlindAbSample(store.lang)
            store.abOriginal = ab.original
            store.abCandidate = ab.candidate
            store.abComparison = null
            store.abReveal = null
            render()
          },
        }),
      ]),
      voteBar,
      revealBanner,
    ])

    return el('div', { className: 'panel-grid' }, [ledgerCard, abCard])
  }

  function applyLangChange(nextLang, autoRelint = true) {
    if (!nextLang || !SUPPORTED_LANG_CODES.has(nextLang) || store.lang === nextLang) return Promise.resolve()
    store.lang = nextLang
    if (store.usingSample) {
      store.lintInput = getSectorSample(store.lang, store.lintStyle || 'fiction')
    }
    if (initialAbSample || (store.abOriginal && store.abCandidate && Object.values(BLIND_AB_SAMPLES).some((pair) => pair.original === store.abOriginal))) {
      const ab = getBlindAbSample(store.lang)
      store.abOriginal = ab.original
      store.abCandidate = ab.candidate
    }
    render()
    if (autoRelint && store.usingSample && store.lintInput.trim()) {
      return executeLintCheck()
    }
    return Promise.resolve()
  }

  function render() {
    if (disposed || !rootElement) return
    rootElement.replaceChildren()

    const langSelect = el(
      'select',
      {
        className: 'lang-select',
        'aria-label': 'Language',
        onChange: async (ev) => {
          await applyLangChange(ev.target.value, true)
        },
      },
      LANGUAGES.map((item) =>
        el('option', {
          value: item.code,
          textContent: item.label,
          selected: store.lang === item.code,
        }),
      ),
    )

    const activeSession = getActiveSession()
    const rawSessionBadge = activeSession.sessionTitle || (activeSession.sessionId ? activeSession.sessionId.slice(0, 12) : '')
    const sessionBadge = rawSessionBadge.length > 28 ? `${rawSessionBadge.slice(0, 27)}…` : rawSessionBadge

    const header = el('header', { className: 'studio-header glass-panel' }, [
      el('div', { className: 'brand-row' }, [
        el('span', { className: 'brand-mark' }, [brandIcon()]),
        el('h1', { className: 'brand-title', textContent: t('brandTitle') }),
        el('span', { className: 'pill pill-accent', textContent: t(bridge.modeKey) }),
        sessionBadge ? el('span', { className: 'pill pill-accent', textContent: sessionBadge }) : null,
        store.state?.root_name ? el('span', { className: 'pill', textContent: store.state.root_name }) : null,
        (store.lintStyle || store.state?.config?.style)
          ? el('span', { className: 'pill pill-ok', textContent: store.lintStyle || store.state?.config?.style })
          : null,
      ]),
      el('div', { className: 'header-controls' }, [
        langSelect,
        el('button', {
          className: 'btn btn-sm',
          textContent: store.theme === 'dark' ? t('themeLight') : t('themeDark'),
          onClick: () => {
            store.theme = store.theme === 'dark' ? 'light' : 'dark'
            applyThemeAttr(store.theme)
            render()
          },
        }),
        el('button', {
          className: 'btn btn-sm',
          textContent: store.busy ? t('refreshing') : t('refresh'),
          disabled: store.busy,
          onClick: refreshState,
        }),
      ]),
    ])

    const tabs = [
      ['overview', t('tabOverview')],
      ['board', t('tabBoard')],
      ['lint', t('tabLint')],
      ['ledger', t('tabLedger')],
    ]
    const tabBar = el(
      'nav',
      { className: 'tab-bar glass-panel', role: 'tablist' },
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

    const shell = el('div', { className: 'studio-shell' }, [
      header,
      el('div', { className: 'nav-row' }, [tabBar]),
      store.banner ? el('div', { className: 'status-banner', textContent: store.banner }) : null,
      body,
    ])
    rootElement.appendChild(shell)
  }

  async function boot() {
    applyThemeAttr(store.theme)
    render()
    await bridge.init()
    if (disposed) return
    await refreshState()
    if (!disposed && store.tab === 'lint' && store.lintInput.trim() && !store.anchorReport) {
      await executeLintCheck()
    }
  }

  void boot()

  return {
    setTheme(nextTheme) {
      if (disposed || (nextTheme !== 'light' && nextTheme !== 'dark')) return
      if (store.theme === nextTheme) return
      store.theme = nextTheme
      applyThemeAttr(store.theme)
      render()
    },
    setLang(nextLang) {
      if (disposed) return Promise.resolve()
      return applyLangChange(nextLang, true)
    },
    setSessionContext(nextContext) {
      if (disposed) return Promise.resolve()
      const prev = getActiveSession()
      const normalized = normalizeSessionContext(nextContext)
      if (normalized.sessionId !== store.sessionContext.sessionId) {
        store.manualSessionId = ''
      }
      store.sessionContext = normalized
      const next = getActiveSession()
      const changedTarget =
        prev.sessionId !== next.sessionId || prev.workspaceRoot !== next.workspaceRoot
      if (changedTarget) {
        store.selectedFilePath = ''
        store.selectedPackageDir = ''
        store.packageDetail = null
        if (!store.usingSample) store.lintInput = ''
        return refreshState()
      }
      if (prev.sessionTitle !== next.sessionTitle) {
        render()
      }
      return Promise.resolve()
    },
    refresh() {
      if (disposed) return Promise.resolve()
      return refreshState()
    },
    dispose() {
      disposed = true
      try {
        rootElement.replaceChildren()
      } catch {
        // Ignore teardown DOM errors.
      }
    },
  }
}
