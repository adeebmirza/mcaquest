import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pageSeo, headTags, siteJsonLd } from './src/seo.js'

const htmlSeo = {
  name: 'mcaquest-seo',
  transformIndexHtml: html => html.replace(
    '</head>',
    `    ${headTags(pageSeo({ kind: 'hub' }))}\n    <script type="application/ld+json" data-seo="site">${JSON.stringify(siteJsonLd())}</script>\n  </head>`
  )
}

export default defineConfig({
  plugins: [react(), htmlSeo],
  server: { port: 5173, host: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion', 'lenis']
        }
      }
    }
  }
})