import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { migrateLegacyHash, interceptLinkClicks } from './router.ts'
import { initPwa } from './pwa.ts'
import { restoreSession } from './session.ts'
import './styles.css'

initPwa()
restoreSession()
migrateLegacyHash()
interceptLinkClicks()
const container = document.getElementById('root')!
// Prerendered notes routes hydrate in place so the painted LCP node survives.
if (container.childElementCount > 0) hydrateRoot(container, <App />)
else createRoot(container).render(<App />)