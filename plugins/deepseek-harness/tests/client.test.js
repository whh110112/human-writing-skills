import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..')
const clientBundlePath = resolve(repoRoot, 'plugins/deepseek-harness/client.js')

test('DSH client bundle loads cleanly and registers sidebar, main panel, and conversation tab', () => {
  const code = readFileSync(clientBundlePath, 'utf8')
  assert.doesNotMatch(code, /<\/script/i)

  let loaded = null
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(entry) {
          loaded = entry
        },
      },
      location: { pathname: '/', search: '' },
      matchMedia: () => ({ matches: false }),
    },
    document: {
      documentElement: {
        lang: 'zh-CN',
        hasAttribute: () => false,
        getAttribute: () => null,
        classList: { contains: () => false },
      },
      baseURI: 'http://127.0.0.1:3080/',
    },
    navigator: { language: 'zh-CN' },
    URL,
    URLSearchParams,
    console,
  }

  vm.runInNewContext(code, sandbox, { filename: 'client.js' })
  assert.ok(loaded, 'client bundle calls window.__ModuleLoader__.load')
  assert.equal(loaded.id, 'dsh-advanced-human-writing')
  assert.equal(typeof loaded.factory, 'function')

  const mockReact = {
    createElement(type, props, ...children) {
      return { type, props: props ?? null, children }
    },
    useRef: (init) => ({ current: init }),
    useEffect: () => {},
    useLayoutEffect: () => {},
  }

  const plugin = loaded.factory((spec) => {
    if (spec === 'react') return mockReact
    throw new Error(`Unexpected runtime external require: ${spec}`)
  })

  assert.ok(Array.isArray(plugin.inject) && plugin.inject.includes('slots'))
  assert.equal(typeof plugin.apply, 'function')

  let activeLocale = 'zh'
  const dicts = new Map()
  const injectedSlots = new Map()
  const registeredEntries = []
  const disposers = []

  const mockCtx = {
    get(serviceName) {
      if (serviceName === 'locale') {
        return {
          register(ns, map) {
            dicts.set(ns, map)
            return () => dicts.delete(ns)
          },
          bind(ns) {
            return (key) => dicts.get(ns)?.[activeLocale]?.[key] ?? dicts.get(ns)?.en?.[key] ?? key
          },
          getSnapshot() {
            return { locale: activeLocale }
          },
          subscribe() {
            return () => {}
          },
        }
      }
      return null
    },
    effect(fn) {
      const res = typeof fn === 'function' ? fn() : null
      if (typeof res === 'function') disposers.push(res)
      return () => {
        if (typeof res === 'function') res()
      }
    },
    slots: {
      inject(slotName, factoryFn) {
        const off = factoryFn()
        injectedSlots.set(slotName, off)
        return () => {
          injectedSlots.delete(slotName)
          if (typeof off === 'function') off()
        }
      },
      register(meta, component) {
        const record = { meta, component }
        registeredEntries.push(record)
        return () => {
          const idx = registeredEntries.indexOf(record)
          if (idx >= 0) registeredEntries.splice(idx, 1)
        }
      },
    },
  }

  plugin.apply(mockCtx)

  const mainEntry = registeredEntries.find((e) => e.meta.name === 'main' && e.meta.key === 'human-writing-studio')
  assert.ok(mainEntry, 'registers main panel for human-writing-studio')
  assert.equal(typeof mainEntry.component(), 'object')

  const sidebarEntry = registeredEntries.find(
    (e) => e.meta.name === 'sidebar.panellist' && e.meta.id === 'human-writing-studio',
  )
  assert.ok(sidebarEntry, 'registers sidebar.panellist entry')
  assert.equal(sidebarEntry.meta.order, 24)
  assert.equal(sidebarEntry.meta.label(), '写作工作台')
  const iconTree = sidebarEntry.component({ size: 18 })
  assert.equal(iconTree.type, 'svg')
  assert.equal(iconTree.props.width, 18)

  const convEntry = registeredEntries.find(
    (e) => e.meta.name === 'conversation.view' && e.meta.id === 'human-writing-studio',
  )
  assert.ok(convEntry, 'registers conversation.view tab')
  assert.equal(convEntry.meta.order, 35)
  assert.equal(convEntry.meta.label(), '写作工作台')
  assert.equal(typeof convEntry.component(), 'object')

  activeLocale = 'en'
  assert.equal(sidebarEntry.meta.label(), 'Writing Studio')
  assert.equal(convEntry.meta.label(), 'Writing Studio')

  for (const dispose of disposers.reverse()) dispose()
  assert.equal(registeredEntries.length, 0)
  assert.equal(dicts.size, 0)
})
