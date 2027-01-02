import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { migrateLegacyHash, interceptLinkClicks, withSlash } from './router.ts'
import { initPwa } from './pwa.ts'
import { restoreSession } from './session.ts'
import './styles.css'

initPwa()
restoreSession()
migrateLegacyHash()
interceptLinkClicks()
const container = document.getElementById('root')!
// A rewrite or legacy hash link can serve the homepage HTML for a different route.
if (container.dataset.prerenderedPath === withSlash(location.pathname)) hydrateRoot(container, <App />)
else createRoot(container).render(<App />)
