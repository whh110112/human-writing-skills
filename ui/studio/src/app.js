import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps'
import { mountStudio } from './studio-core.js'

const root = document.getElementById('app')
if (root) {
  mountStudio(root, {
    themeTarget: document.documentElement,
    surface: 'standalone',
    enableMcpApp: true,
    createMcpApp: () => ({
      App,
      applyDocumentTheme,
      applyHostStyleVariables,
    }),
  })
}
