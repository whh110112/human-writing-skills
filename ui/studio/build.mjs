import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const studioDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(studioDir, '../..')
const entryJs = resolve(studioDir, 'src/app.js')
const dshClientJs = resolve(studioDir, 'src/dsh-client.js')
const stylesCss = resolve(studioDir, 'src/styles.css')
const outHtml = resolve(repoRoot, 'humanwriting/studio_app.html')
const outDshClient = resolve(repoRoot, 'plugins/deepseek-harness/client.js')

const cssCode = readFileSync(stylesCss, 'utf8').replace(/<\/style/gi, '<\\/style')

const bundled = await build({
  entryPoints: [entryJs],
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  write: false,
})

const jsCode = bundled.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Human Writing Studio</title>
<style>${cssCode}</style>
</head>
<body>
<div id="app" class="studio-shell">
  <div class="card">Loading Human Writing Studio...</div>
</div>
<script>${jsCode}</script>
</body>
</html>
`

writeFileSync(outHtml, html, 'utf8')
console.log(`Built ${outHtml} (${Buffer.byteLength(html, 'utf8')} bytes)`)

const clientBundled = await build({
  entryPoints: [dshClientJs],
  bundle: true,
  minify: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  external: ['react'],
  define: {
    __HW_STUDIO_CSS__: JSON.stringify(cssCode),
  },
  write: false,
})

const clientInner = clientBundled.outputFiles[0].text.trim()
const dshBundle = [
  '/* Auto-generated DSH browser plugin bundle from ui/studio/src/dsh-client.js */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-advanced-human-writing',",
  '  factory(require) {',
  '    const module = { exports: {} };',
  '    const exports = module.exports;',
  clientInner,
  '    return module.exports && module.exports.__esModule ? module.exports.default ?? module.exports : module.exports;',
  '  },',
  '});',
  '',
].join('\n')

writeFileSync(outDshClient, dshBundle, 'utf8')
console.log(`Built ${outDshClient} (${Buffer.byteLength(dshBundle, 'utf8')} bytes)`)
