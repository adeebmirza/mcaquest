import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pageSeo, headTags, siteJsonLd } from './src/seo.ts'

const htmlSeo = {
  name: 'mcaquest-seo',
  transformIndexHtml: (html: string) => html.replace(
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
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](framer-motion|lenis)[\\/]/ }
          ]
        }
      }
    }
  }
})