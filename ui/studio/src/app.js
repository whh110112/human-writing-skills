import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps'

const I18N = {
  zh: {
    brandTitle: 'Human Writing Studio',
    modeMcp: 'Antigravity MCP App',
    modeDsh: 'DSH Web 工作台',
    modeOpencode: 'OpenCode 玻璃工作台',
    modeWeb: 'Web Studio（玻璃工作台）',
    refresh: '刷新工作区',
    refreshing: '同步中…',
    tabOverview: '工作区配置',
    tabBoard: '长篇协作看板',
    tabLint: '去AI审查与衔接诊断',
    tabLedger: '设定账本与盲评',
    overviewConfigTitle: '项目默认配置（.humanwriting.json）',
    configActive: '已启用',
    configUnset: '未创建',
    defaultStyle: '默认体裁（Style）',
    docType: '文档类型（Document Type）',
    contextPath: '权威设定 / 账本路径（Context）',
    allowedRules: '已放行规则（Allowlist）',
    noAllowed: '暂无放行规则。',
    saveDefaults: '保存默认配置',
    savedDefaults: '已保存 .humanwriting.json 默认配置。',
    runtimeTitle: '运行环境与长篇任务包',
    filesCount: '文本文件',
    rulesCount: '确定性规则',
    skillsLabel: '内置 3 套精简 Skill 与兜底规则',
    noPackages: '工作区暂未检测到长篇写作或审计任务包。',
    inspectBoard: '进入看板',
    boardEmpty: '暂未检测到长篇写作或审计包，可先调用 plan_long_form_writing 或 plan_long_form_audit 生成任务。',
    boardTitle: '长篇分块协作看板',
    packageDir: '任务包目录',
    gatePassed: '已通过汇总门禁',
    gateOpen: '审核进行中',
    lintInputTitle: '正文输入与确定性诊断',
    loadFile: '加载工作区文稿',
    selectFilePlaceholder: '— 选择工作区文稿 —',
    styleLabel: '文体风格',
    candidateLabel: '待审草稿 / 改写文本',
    candidatePlaceholder: '粘贴待审章节或正文……',
    origLabel: '对照原文（可选，同步校验实体/数值/语义保真）',
    origPlaceholder: '可选：粘贴改写前原文以核对不可变信息与核心意思……',
    runCheck: '运行确定性诊断与锚点检查',
    highlightsTitle: '原文诊断与段落衔接',
    viewInline: '原文高亮',
    viewAnchors: '段落衔接轨',
    noFindings: '未命中确定性规则。',
    runPromptHint: '点击左侧“运行确定性诊断与锚点检查”查看逐段诊断与标红结果。',
    allowBtn: '+ 忽略此规则',
    paraPrefix: '第',
    paraSuffix: '段',
    anchoredBadge: '衔接正常',
    flaggedBadge: '待修锚点',
    timeLabel: '时间锚点',
    settingLabel: '场景锚点',
    fixGuideTitle: '建议优先修复：',
    ledgerTitle: '人物与世界观连续性账本',
    confirmed: '已确认',
    pending: '待定悬念',
    conflicts: '冲突',
    ledgerEmpty: '请在“工作区配置”中指定 Context 路径（如 ledger.md）以在此实时预览连续性账本。',
    abTitle: '双盲 A/B 审校对照',
    totalVotes: '总票数',
    origWins: '原文胜',
    candWins: '改写胜',
    ties: '平局',
    abOriginal: '原始文本（Original）',
    abCandidate: '修订文本（Candidate）',
    startBlind: '生成盲评 A/B 组对',
    versionA: '版本 A（已打乱）',
    versionB: '版本 B（已打乱）',
    preferA: '偏好 A',
    preferB: '偏好 B',
    tieBtn: '两者相当',
    insufficientBtn: '依据不足',
    pasteNeedText: '请先加载工作区文稿或粘贴待检查文本。',
    pasteNeedPair: '请同时填写原文与修订文本后再启动盲评。',
  },
  en: {
    brandTitle: 'Human Writing Studio',
    modeMcp: 'Antigravity MCP App',
    modeDsh: 'DSH Web Studio',
    modeOpencode: 'OpenCode Studio',
    modeWeb: 'Web Studio',
    refresh: 'Refresh',
    refreshing: 'Syncing...',
    tabOverview: 'Workspace',
    tabBoard: 'Long-Form Board',
    tabLint: 'Lint & Anchors',
    tabLedger: 'Ledger & Blind A/B',
    overviewConfigTitle: 'Workspace Defaults (.humanwriting.json)',
    configActive: 'Active',
    configUnset: 'Not Created',
    defaultStyle: 'Default Style',
    docType: 'Document Type',
    contextPath: 'Authoritative Context / Ledger Path',
    allowedRules: 'Suppressed Lint Rules',
    noAllowed: 'No suppressed rules.',
    saveDefaults: 'Save Defaults',
    savedDefaults: 'Saved .humanwriting.json defaults.',
    runtimeTitle: 'Runtime & Active Packages',
    filesCount: 'text files',
    rulesCount: 'deterministic rules',
    skillsLabel: '3 Lean Skills + Built-in Fallback',
    noPackages: 'No long-form writing or chunk-audit packages found in workspace.',
    inspectBoard: 'Inspect Board',
    boardEmpty: 'No long-form packages detected yet. Run plan_long_form_writing or plan_long_form_audit to start a project.',
    boardTitle: 'Long-Form Task Board',
    packageDir: 'Package Directory',
    gatePassed: 'Gate Passed',
    gateOpen: 'In Progress',
    lintInputTitle: 'Prose Input & Diagnostics',
    loadFile: 'Load Workspace File',
    selectFilePlaceholder: '-- Load workspace file --',
    styleLabel: 'Style',
    candidateLabel: 'Candidate / Draft Text',
    candidatePlaceholder: 'Paste draft or chapter prose to inspect...',
    origLabel: 'Original Text (Optional — checks literals & fidelity)',
    origPlaceholder: 'Optional: paste original text to also verify protected literals and meaning fidelity...',
    runCheck: 'Run Lint & Anchor Check',
    highlightsTitle: 'Highlights & Paragraph Anchors',
    viewInline: 'Inline Highlights',
    viewAnchors: 'Paragraph Anchor Map',
    noFindings: 'No lint patterns matched.',
    runPromptHint: 'Run a check to view highlighted findings and paragraph ownership.',
    allowBtn: '+ Allow',
    paraPrefix: 'P',
    paraSuffix: '',
    anchoredBadge: 'Anchored',
    flaggedBadge: 'Needs Anchor',
    timeLabel: 'Time cue',
    settingLabel: 'Setting cue',
    fixGuideTitle: 'Recommended Repairs:',
    ledgerTitle: 'Continuity Ledger Viewer',
    confirmed: 'Confirmed',
    pending: 'Pending',
    conflicts: 'Conflicts',
    ledgerEmpty: 'Set "context" in Workspace (.humanwriting.json) to preview your continuity ledger here.',
    abTitle: 'Blind A/B Evaluation',
    totalVotes: 'Total',
    origWins: 'Orig',
    candWins: 'Rev',
    ties: 'Tie',
    abOriginal: 'Original',
    abCandidate: 'Candidate',
    startBlind: 'Start Blind A/B Pair',
    versionA: 'Version A',
    versionB: 'Version B',
    preferA: 'Prefer A',
    preferB: 'Prefer B',
    tieBtn: 'Tie',
    insufficientBtn: 'Insufficient Evidence',
    pasteNeedText: 'Paste draft text or load a file first.',
    pasteNeedPair: 'Provide both Original and Candidate texts.',
  },
}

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

function resolveRpcEndpoint() {
  const path = window.location.pathname || '/'
  if (path.endsWith('/plugins/human-writing') || path.endsWith('/plugins/human-writing/')) {
    return '/plugins/human-writing/api/rpc'
  }
  return './api/rpc'
}

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search)
  const q = params.get('lang')
  if (q === 'zh' || q === 'en') return q
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

function detectInitialTheme() {
  const params = new URLSearchParams(window.location.search)
  const q = params.get('theme')
  if (q === 'light' || q === 'dark') return q
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyThemeAttr(theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

class StudioBridge {
  constructor(onPushResult) {
    const hostParam = new URLSearchParams(window.location.search).get('host')
    if (hostParam === 'antigravity') this.modeKey = 'modeMcp'
    else if (hostParam === 'dsh') this.modeKey = 'modeDsh'
    else if (hostParam === 'opencode') this.modeKey = 'modeOpencode'
    else this.modeKey = window.location.pathname.includes('/plugins/human-writing') ? 'modeDsh' : 'modeWeb'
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
      if (ctx?.theme) {
        applyDocumentTheme(ctx.theme)
        store.theme = ctx.theme === 'dark' ? 'dark' : 'light'
        applyThemeAttr(store.theme)
        render()
      }
      if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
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
          applyDocumentTheme(ctx.theme)
          store.theme = ctx.theme === 'dark' ? 'dark' : 'light'
          applyThemeAttr(store.theme)
        }
        if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
        return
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

const urlParams = new URLSearchParams(window.location.search)
const initialTab = urlParams.get('tab')

const store = {
  lang: detectInitialLang(),
  theme: detectInitialTheme(),
  tab: ['overview', 'board', 'lint', 'ledger'].includes(initialTab) ? initialTab : 'lint',
  lintView: urlParams.get('view') === 'anchors' ? 'anchors' : 'inline',
  state: null,
  selectedPackageDir: '',
  packageDetail: null,
  selectedFilePath: urlParams.get('file') || '',
  lintInput: '',
  originalInput: '',
  lintStyle: '',
  lintReport: null,
  anchorReport: null,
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

function t(key) {
  return (I18N[store.lang] || I18N.en)[key] || key
}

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
    if (!store.lintInput && (store.selectedFilePath || state.files?.length)) {
      const targetFile = store.selectedFilePath || state.files.find((f) => f.endsWith('.md')) || state.files[0]
      if (targetFile) {
        try {
          const data = await bridge.callTool('studio_read_file', { path: targetFile })
          store.selectedFilePath = targetFile
          store.lintInput = data.text || ''
        } catch {
          // Optional auto-preload failure does not block Studio.
        }
      }
    }
    store.banner = ''
  } catch (err) {
    store.banner = err.message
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
  return store.lang === 'zh' ? `剩余 ${mins}分${secs}秒` : `${mins}m ${secs}s left`
}

function statusPillClass(status) {
  if (status === 'approved' || status === 'submitted' || status === 'pass') return 'pill pill-ok'
  if (status === 'claimed' || status === 'ready') return 'pill pill-accent'
  if (status === 'revise' || status === 'expired') return 'pill pill-warn'
  if (status === 'blocked' || status === 'error') return 'pill pill-danger'
  return 'pill'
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

  const configCard = el('div', { className: 'card' }, [
    el('div', { className: 'card-title' }, [
      el('span', { textContent: t('overviewConfigTitle') }),
      el('span', {
        className: state.config_path ? 'pill pill-ok' : 'pill',
        textContent: state.config_path ? t('configActive') : t('configUnset'),
      }),
    ]),
    state.config_error ? el('div', { className: 'status-banner', textContent: state.config_error }) : null,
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
          el('span', { className: statusPillClass(statusLabel), textContent: statusLabel }),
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

  const fixes = anchorData.summary?.recommended_fixes || []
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

  const rows = anchorData.paragraphs.map((p) => {
    const flagged = p.status === 'flagged'
    return el('div', { className: flagged ? 'anchor-row anchor-row-flagged' : 'anchor-row' }, [
      el('div', { className: 'task-head' }, [
        el('span', { className: 'task-id', textContent: `${t('paraPrefix')}${p.index}${t('paraSuffix')} L${p.line}` }),
        el('div', { className: 'metric-strip' }, [
          el('span', { className: flagged ? 'pill pill-warn' : 'pill pill-ok', textContent: p.subject_anchor }),
          el('span', { className: 'pill', textContent: `${t('settingLabel')}: ${p.setting_cue}` }),
          el('span', { className: 'pill', textContent: `${t('timeLabel')}: ${p.time_cue}` }),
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

async function executeLintCheck() {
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
    const [anchorRes, statsRes] = await Promise.all([
      bridge.callTool('check_narrative_anchors', { text, style, allow }),
      bridge.callTool('get_style_statistics', { text, style }),
    ])
    store.anchorReport = anchorRes
    store.lintReport = anchorRes.lint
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
    store.banner = err.message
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
          store.selectedFilePath = ev.target.value
          const data = await bridge.callTool('studio_read_file', { path: ev.target.value })
          store.lintInput = data.text || ''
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
      },
    },
    styles.map((s) => el('option', { value: s, textContent: s, selected: (store.lintStyle || 'fiction') === s })),
  )

  const draftArea = el('textarea', {
    className: 'prose-textarea',
    placeholder: t('candidatePlaceholder'),
    onInput: (ev) => {
      store.lintInput = ev.target.value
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
          textContent: `Literals ${store.protectionReport?.ok ? 'PASS' : 'CHECK'}`,
        }),
        el('span', { className: 'pill pill-accent', textContent: `Fidelity ${store.fidelityReport.status}` }),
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
  ])

  const scorePills = []
  if (store.lintReport) {
    scorePills.push(
      el('span', {
        className: findings.length ? 'pill pill-warn' : 'pill pill-ok',
        textContent: `Score ${store.lintReport.score} (${store.lintReport.label})`,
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

  return el('div', { className: 'panel-grid' }, [
    el('div', { className: 'card' }, [
      el('div', { className: 'card-title' }, [el('span', { textContent: t('lintInputTitle') })]),
      el('div', { className: 'field' }, [el('label', { textContent: t('loadFile') }), filePicker]),
      el('div', { className: 'field' }, [el('label', { textContent: t('styleLabel') }), stylePicker]),
      el('div', { className: 'field' }, [el('label', { textContent: t('candidateLabel') }), draftArea]),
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
        : renderHighlightedText(store.lintInput, findings),
      el('div', { className: 'task-list', style: 'margin-top:12px' }, findingsList),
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

  const header = el('header', { className: 'studio-header glass-panel' }, [
    el('div', { className: 'brand-row' }, [
      el('span', { className: 'brand-mark' }, [brandIcon()]),
      el('h1', { className: 'brand-title', textContent: t('brandTitle') }),
      el('span', { className: 'pill pill-accent', textContent: t(bridge.modeKey) }),
      store.state?.root_name ? el('span', { className: 'pill', textContent: store.state.root_name }) : null,
      store.state?.config?.style ? el('span', { className: 'pill pill-ok', textContent: store.state.config.style }) : null,
    ]),
    el('div', { className: 'header-controls' }, [
      el('button', {
        className: 'btn btn-sm',
        textContent: store.lang === 'zh' ? 'EN' : '中文',
        onClick: () => {
          store.lang = store.lang === 'zh' ? 'en' : 'zh'
          render()
        },
      }),
      el('button', {
        className: 'btn btn-sm',
        textContent: store.theme === 'dark' ? 'Light Frost' : 'Dark Obsidian',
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

  root.appendChild(header)
  root.appendChild(el('div', { className: 'nav-row' }, [tabBar]))
  if (store.banner) {
    root.appendChild(el('div', { className: 'status-banner', textContent: store.banner }))
  }
  root.appendChild(body)
}

async function boot() {
  applyThemeAttr(store.theme)
  bridge = new StudioBridge(hydrateFromPush)
  render()
  await bridge.init()
  await refreshState()
  if (store.tab === 'lint' && store.lintInput.trim() && !store.anchorReport) {
    await executeLintCheck()
  }
}

boot()
