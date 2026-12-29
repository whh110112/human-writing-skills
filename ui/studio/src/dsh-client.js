/* global __HW_STUDIO_CSS__ */
import React from 'react'
import { mountStudio } from './studio-core.js'

export const PANEL_ID = 'human-writing-studio'
export const LOCALE_NS = 'humanWritingStudio'

const MESSAGES = {
  zh: { nav: '写作工作台', tab: '写作工作台' },
  en: { nav: 'Writing Studio', tab: 'Writing Studio' },
  ja: { nav: '執筆スタジオ', tab: '執筆スタジオ' },
  es: { nav: 'Estudio de Escritura', tab: 'Estudio' },
  fr: { nav: 'Studio d’Écriture', tab: 'Studio' },
  pt: { nav: 'Estúdio de Escrita', tab: 'Estúdio' },
  ko: { nav: '글쓰기 스튜디오', tab: '글쓰기 스튜디오' },
  tr: { nav: 'Yazma Stüdyosu', tab: 'Yazma Stüdyosu' },
  de: { nav: 'Writing Studio', tab: 'Writing Studio' },
  ru: { nav: 'Writing Studio', tab: 'Writing Studio' },
}

const STUDIO_LANGS = new Set(['zh', 'en', 'es', 'fr', 'pt', 'ja', 'ko', 'tr'])

export function detectDshTheme() {
  const root = typeof document !== 'undefined' ? document.documentElement : null
  if (root) {
    if (
      root.hasAttribute('data-ds-dark-theme') ||
      root.getAttribute('data-theme') === 'dark' ||
      root.classList.contains('dark')
    ) {
      return 'dark'
    }
    if (
      root.getAttribute('data-theme') === 'light' ||
      root.hasAttribute('data-ds-light-theme') ||
      root.classList.contains('light')
    ) {
      return 'light'
    }
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

export function resolveStudioLang(rawLocale) {
  const candidate = String(
    rawLocale || (typeof document !== 'undefined' ? document.documentElement?.lang : '') || (typeof navigator !== 'undefined' ? navigator.language : '') || 'en',
  )
    .trim()
    .toLowerCase()
  const primary = candidate.split(/[-_]/)[0]
  if (STUDIO_LANGS.has(primary)) return primary
  return 'en'
}

export function resolveDshRpcEndpoint() {
  if (typeof document !== 'undefined' && typeof document.baseURI === 'string' && document.baseURI) {
    try {
      const base = new URL(document.baseURI)
      if (base.protocol === 'http:' || base.protocol === 'https:' || base.protocol === 'dsh-app:') {
        return new URL('plugins/human-writing/api/rpc', document.baseURI).toString()
      }
    } catch {
      // Fallback to root-relative route below.
    }
  }
  return '/plugins/human-writing/api/rpc'
}

export function resolveActiveSessionContext(props = {}, sessionsState, workspacesState) {
  const byId = sessionsState?.byId && typeof sessionsState.byId === 'object' ? sessionsState.byId : {}
  const activeSessionId = String(props?.sessionId || sessionsState?.current || '')
  const summary = activeSessionId ? byId[activeSessionId] : undefined
  const items = Array.isArray(workspacesState?.items) ? workspacesState.items : []
  const recentId = workspacesState?.recentWorkspaceId
  const recentWorkspace = recentId ? items.find((item) => item?.workspaceId === recentId) : undefined

  let workspaceRoot = ''
  if (typeof summary?.cwd === 'string' && summary.cwd.trim()) {
    workspaceRoot = summary.cwd.trim()
  } else if (typeof recentWorkspace?.path === 'string' && recentWorkspace.path.trim()) {
    workspaceRoot = recentWorkspace.path.trim()
  } else if (typeof items[0]?.path === 'string' && items[0].path.trim()) {
    workspaceRoot = items[0].path.trim()
  }

  const sessionTitle = String(
    summary?.title || summary?.displayTitle || recentWorkspace?.title || '',
  ).trim()

  const sessions = []
  const seen = new Set()
  const pushRow = (id, row) => {
    if (!id || seen.has(id) || !row || typeof row !== 'object') return
    const cwd = typeof row.cwd === 'string' ? row.cwd.trim() : ''
    if (!cwd && id !== activeSessionId) return
    seen.add(id)
    sessions.push({
      id,
      title: String(row.title || row.displayTitle || id).trim() || id,
      cwd: cwd || workspaceRoot,
    })
  }
  if (activeSessionId && summary) {
    pushRow(activeSessionId, summary)
  }
  for (const [id, row] of Object.entries(byId)) {
    if (sessions.length >= 20) break
    pushRow(id, row)
  }

  return {
    sessionId: activeSessionId,
    sessionTitle,
    workspaceRoot,
    sessions,
    sessionsKey: sessions.map((s) => `${s.id}:${s.title}:${s.cwd}`).join('|'),
  }
}

function getStudioCssText() {
  if (typeof __HW_STUDIO_CSS__ === 'string') return __HW_STUDIO_CSS__
  if (typeof globalThis !== 'undefined' && typeof globalThis.__HW_STUDIO_CSS__ === 'string') {
    return globalThis.__HW_STUDIO_CSS__
  }
  return ''
}

export function StudioSidebarIcon({ size = 16 } = {}) {
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.8',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    React.createElement('path', { d: 'M12 19l7-7 3 3-7 7-3-3z' }),
    React.createElement('path', { d: 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z' }),
    React.createElement('path', { d: 'M2 2l7.586 7.586' }),
  )
}

function createStudioComponent(surface, localeService) {
  function StudioSurface({ surfaceName, sessionContext }) {
    const hostRef = React.useRef(null)
    const controllerRef = React.useRef(null)
    const initialContextRef = React.useRef(sessionContext)
    const cssText = getStudioCssText()

    React.useEffect(() => {
      const host = hostRef.current
      if (!host || typeof host.attachShadow !== 'function') return undefined

      const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' })
      if (typeof shadow.replaceChildren === 'function') {
        shadow.replaceChildren()
      } else {
        while (shadow.firstChild) shadow.removeChild(shadow.firstChild)
      }

      const styleNode = document.createElement('style')
      styleNode.textContent = cssText
      const rootNode = document.createElement('div')
      rootNode.className = 'studio-host-root'
      shadow.appendChild(styleNode)
      shadow.appendChild(rootNode)

      const currentLocale = localeService?.getSnapshot?.()?.locale || localeService?.getSnapshot?.()?.current
      const controller = mountStudio(rootNode, {
        themeTarget: rootNode,
        surface: surfaceName,
        hostMode: 'modeDsh',
        rpcEndpoint: resolveDshRpcEndpoint(),
        enableMcpApp: false,
        initialTheme: detectDshTheme(),
        initialLang: resolveStudioLang(currentLocale),
        initialSessionContext: initialContextRef.current,
      })
      controllerRef.current = controller

      let observer = null
      if (typeof MutationObserver === 'function' && document.documentElement) {
        observer = new MutationObserver(() => {
          controller.setTheme(detectDshTheme())
          if (!localeService) {
            void controller.setLang(resolveStudioLang())
          }
        })
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-ds-dark-theme', 'data-ds-light-theme', 'data-theme', 'class', 'lang'],
        })
      }

      let unsubLocale = null
      if (localeService && typeof localeService.subscribe === 'function') {
        unsubLocale = localeService.subscribe(() => {
          const snap = localeService.getSnapshot?.()
          const nextLocale = snap?.locale || snap?.current
          void controller.setLang(resolveStudioLang(nextLocale))
        })
      }

      return () => {
        if (controllerRef.current === controller) {
          controllerRef.current = null
        }
        if (typeof unsubLocale === 'function') {
          try { unsubLocale() } catch {}
        }
        if (observer) {
          try { observer.disconnect() } catch {}
        }
        controller.dispose()
      }
    }, [surfaceName, cssText])

    React.useEffect(() => {
      if (controllerRef.current && sessionContext) {
        void controllerRef.current.setSessionContext(sessionContext)
      }
    }, [
      sessionContext?.sessionId,
      sessionContext?.workspaceRoot,
      sessionContext?.sessionTitle,
      sessionContext?.sessionsKey,
    ])

    return React.createElement('div', {
      ref: hostRef,
      'data-hw-studio-surface': surfaceName,
      style: {
        width: '100%',
        height: '100%',
        minWidth: 0,
        minHeight: 0,
        flex: '1 1 0%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      },
    })
  }

  function StudioConversationFrame({ sessionContext }) {
    const wrapperRef = React.useRef(null)

    React.useLayoutEffect(() => {
      const node = wrapperRef.current
      const scroller = node?.closest?.('[data-conversation-scroll]')
      if (!scroller) return undefined

      const prevOverscroll = scroller.getAttribute('data-conversation-overscroll')
      const prevAnchor = scroller.getAttribute('data-conversation-scroll-anchor')
      scroller.setAttribute('data-conversation-overscroll', 'none')
      scroller.setAttribute('data-conversation-scroll-anchor', 'none')

      return () => {
        if (prevOverscroll === null) scroller.removeAttribute('data-conversation-overscroll')
        else scroller.setAttribute('data-conversation-overscroll', prevOverscroll)
        if (prevAnchor === null) scroller.removeAttribute('data-conversation-scroll-anchor')
        else scroller.setAttribute('data-conversation-scroll-anchor', prevAnchor)
      }
    }, [])

    return React.createElement(
      'div',
      {
        ref: wrapperRef,
        style: {
          flex: '1 1 0',
          minHeight: 0,
          height: '100%',
          width: '100%',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1,
          marginTop: '1px',
          marginBottom: 'calc(var(--dsh-composer-height, 0px) * -1)',
          paddingBottom: 'var(--dsh-composer-height, 0px)',
          boxSizing: 'border-box',
          overflow: 'hidden',
        },
      },
      React.createElement(StudioSurface, { surfaceName: 'conversation-tab', sessionContext }),
    )
  }

  const renderSurface = (sessionContext) => (
    surface === 'conversation-tab'
      ? React.createElement(StudioConversationFrame, { sessionContext })
      : React.createElement(StudioSurface, { surfaceName: 'sidebar', sessionContext })
  )

  function WithSessionsAndWorkspaces(props) {
    const sessionsState = props.useSessions((s) => s)
    const workspacesState = props.useWorkspaces((s) => s)
    return renderSurface(resolveActiveSessionContext(props, sessionsState, workspacesState))
  }

  function WithSessionsOnly(props) {
    const sessionsState = props.useSessions((s) => s)
    return renderSurface(resolveActiveSessionContext(props, sessionsState, undefined))
  }

  function WithWorkspacesOnly(props) {
    const workspacesState = props.useWorkspaces((s) => s)
    return renderSurface(resolveActiveSessionContext(props, undefined, workspacesState))
  }

  return function StudioSlotEntry(props = {}) {
    const hasSessions = typeof props?.useSessions === 'function'
    const hasWorkspaces = typeof props?.useWorkspaces === 'function'
    if (hasSessions && hasWorkspaces) {
      return React.createElement(WithSessionsAndWorkspaces, props)
    }
    if (hasSessions) {
      return React.createElement(WithSessionsOnly, props)
    }
    if (hasWorkspaces) {
      return React.createElement(WithWorkspacesOnly, props)
    }
    return renderSurface(resolveActiveSessionContext(props, undefined, undefined))
  }
}

export const name = 'human-writing-studio'
export const inject = ['slots']

export function apply(ctx) {
  const localeService = typeof ctx.get === 'function' ? ctx.get('locale') : null
  let hostTranslate = null

  if (localeService && typeof localeService.register === 'function') {
    try {
      ctx.effect(() => localeService.register(LOCALE_NS, MESSAGES), 'human-writing-studio: dictionaries')
    } catch {
      // Optional locale registration failure keeps built-in dictionary fallback.
    }
    try {
      if (typeof localeService.bind === 'function') {
        hostTranslate = localeService.bind(LOCALE_NS)
      }
    } catch {
      hostTranslate = null
    }
  }

  const translate = (key) => {
    if (typeof hostTranslate === 'function') {
      try {
        const value = hostTranslate(key)
        if (value && value !== key && !String(value).endsWith(`.${key}`)) return value
      } catch {
        // Fall through to local dictionary.
      }
    }
    const snapLang = localeService?.getSnapshot?.()?.locale || localeService?.getSnapshot?.()?.current
    const lang = resolveStudioLang(snapLang)
    const dict = MESSAGES[lang] || MESSAGES.en
    return dict[key] || MESSAGES.en[key] || key
  }

  const StudioMainPanel = createStudioComponent('sidebar', localeService)
  const StudioConversationView = createStudioComponent('conversation-tab', localeService)

  const disposers = []
  const trackDisposer = (maybeDisposer) => {
    if (typeof maybeDisposer === 'function') disposers.push(maybeDisposer)
  }

  trackDisposer(
    ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: PANEL_ID,
        },
        StudioMainPanel,
      ),
    ),
  )

  trackDisposer(
    ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register(
        {
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 24,
          label: () => translate('nav'),
        },
        StudioSidebarIcon,
      ),
    ),
  )

  trackDisposer(
    ctx.slots.inject('conversation.view', () =>
      ctx.slots.register(
        {
          name: 'conversation.view',
          id: PANEL_ID,
          order: 35,
          label: () => translate('tab'),
        },
        StudioConversationView,
      ),
    ),
  )

  if (typeof ctx.effect === 'function' && disposers.length) {
    ctx.effect(() => () => {
      for (const dispose of disposers.splice(0).reverse()) {
        try { dispose() } catch {}
      }
    }, 'human-writing-studio: slots')
  }
}

export const activate = apply
