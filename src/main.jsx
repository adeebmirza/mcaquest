import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { migrateLegacyHash, interceptLinkClicks } from './router.js'
import { initPwa } from './pwa.js'
import './styles.css'

initPwa()
migrateLegacyHash()
interceptLinkClicks()
createRoot(document.getElementById('root')).render(<App />)