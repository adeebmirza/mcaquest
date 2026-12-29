import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TEXT } from './src/constants/text.js'

const htmlText = {
  name: 'forge-html-text',
  transformIndexHtml: () => [
    { tag: 'title', children: TEXT.metadata.title, injectTo: 'head' },
    { tag: 'meta', attrs: { name: 'description', content: TEXT.metadata.description }, injectTo: 'head' }
  ]
}

export default defineConfig({
  plugins: [react(), htmlText],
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