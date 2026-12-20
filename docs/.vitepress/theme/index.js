import DefaultTheme from 'vitepress/theme'
import mermaid from 'mermaid'
import Layout from './Layout.vue'
import FundingLayout from './FundingLayout.vue'
import DiagramModal from '../components/DiagramModal.vue'
import CodeBlock from '../components/CodeBlock.vue'
import ClientGrid from '../components/ClientGrid.vue'
import './custom.css'

// Stop Mermaid's own window-load render, which draws "Syntax error in text" in the
// docs plugin's still-empty placeholders. The plugin also sets this, but only after
// mount, which can be too late, so it has to happen here at import time.
mermaid.initialize({ startOnLoad: false })

export default {
  extends: DefaultTheme,
  Layout: Layout,
  enhanceApp({ app, router }) {
    app.component('DiagramModal', DiagramModal)
    app.component('CodeBlock', CodeBlock)
    app.component('ClientGrid', ClientGrid)
    app.component('FundingLayout', FundingLayout)
  },
  setup() {
    // Force dark mode on initial load
    if (typeof window !== 'undefined' && !localStorage.getItem('vitepress-theme-appearance')) {
      localStorage.setItem('vitepress-theme-appearance', 'dark')
    }
  }
}