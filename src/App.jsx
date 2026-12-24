import React, { useEffect, useState, useCallback } from 'react'
import { session } from './session.js'
import Home from './components/Home.jsx'
import Subjects from './components/Subjects.jsx'
import SubjectPage from './components/SubjectPage.jsx'
import TopicPage from './components/TopicPage.jsx'
import PYQPage from './components/PYQPage.jsx'
import SyllabusPage from './components/SyllabusPage.jsx'
import TestSetup from './components/TestSetup.jsx'
import TestRunner from './components/TestRunner.jsx'
import Results from './components/Results.jsx'

export const navigate = path => { location.hash = path }

function parseHash() {
  const h = location.hash.replace(/^#/, '') || '/'
  const [path, qs] = h.split('?')
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(qs || ''), path }
}

const NAV = [
  { path: '/', label: 'Home', key: '' },
  { path: '/subjects', label: 'Subjects', key: 'subjects' },
  { path: '/pyq', label: 'PYQs', key: 'pyq' },
  { path: '/syllabus', label: 'Syllabus', key: 'syllabus' }
]

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState(null)

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); setMenuOpen(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    let t
    const onToast = e => {
      setToastMsg(e.detail)
      clearTimeout(t)
      t = setTimeout(() => setToastMsg(null), 2600)
    }
    window.addEventListener('forge-toast', onToast)
    return () => { window.removeEventListener('forge-toast', onToast); clearTimeout(t) }
  }, [])

  const key = route.parts[0] || ''
  let page
  if (key === '') page = <Home />
  else if (key === 'subjects') page = <Subjects />
  else if (key === 'subject') page = <SubjectPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'topic') page = <TopicPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'pyq') page = <PYQPage key={route.query.get('year') || 'latest'} initialYear={route.query.get('year')} />
  else if (key === 'syllabus') page = <SyllabusPage />
  else if (key === 'setup') page = <TestSetup key={`${route.parts[1]}-${route.parts[2]}`} mode={route.parts[1] || 'topic'} id={route.parts[2]} />
  else if (key === 'test') page = session.test ? <TestRunner /> : <Home />
  else if (key === 'results') page = session.result ? <Results /> : <Home />
  else page = <Home />

  const inTest = key === 'test' && session.test

  return (
    <>
      <div className="bg-scene" />
      <div className="bg-grid" />
      <nav className="nav">
        <div className="nav-inner">
          <a className="brand" href="#/">
            <span className="brand-mark">N</span>
            NIMCET<em>Forge</em>
          </a>
          <button className="nav-burger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">☰</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV.map(n => (
              <a key={n.path} href={`#${n.path}`} className={`nav-link ${key === n.key || (n.key === 'subjects' && (key === 'subject' || key === 'topic')) ? 'active' : ''}`}>
                {n.label}
              </a>
            ))}
            {!inTest && <a href="#/setup/full" className="nav-cta">⚡ Full Mock Test</a>}
          </div>
        </div>
      </nav>
      {page}
      {!inTest && (
        <footer className="footer">
          <div className="container footer-inner">
            <div>
              <strong style={{ color: 'var(--text)' }}>NIMCET Forge</strong> — built for NIMCET 2027 aspirants.
              <div style={{ marginTop: 4 }}>PYQs are memory-based reconstructions; 2024–25 items verified against published keys. Not affiliated with the NITs.</div>
            </div>
            <div style={{ display: 'flex', gap: 18 }}>
              <a href="#/subjects">Practice</a>
              <a href="#/pyq">PYQs</a>
              <a href="#/setup/full">Mock Test</a>
            </div>
          </div>
        </footer>
      )}
      {toastMsg && <div className="toast">✓ {toastMsg}</div>}
    </>
  )
}