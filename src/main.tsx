import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { migrateLegacyHash, interceptLinkClicks } from './router.ts'
import { initPwa } from './pwa.ts'
import './styles.css'

initPwa()
migrateLegacyHash()
interceptLinkClicks()
createRoot(document.getElementById('root')!).render(<App />)