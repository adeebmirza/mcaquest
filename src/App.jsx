import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { session } from './session.js'
import { Glider, Magnetic, EASE } from './motion.jsx'
import { ExamContext } from './examContext.js'
import { EXAMS, getExam } from './data/exams.js'
import { makeHref, parseHash } from './router.js'
import { initSmoothScroll, destroySmoothScroll, scrollToTop } from './scroll.js'
import { currentTheme, toggleTheme } from './theme.js'
import { TEXT } from './constants/text.js'
import Hub from './components/Hub.jsx'
import Home from './components/Home.jsx'
import Subjects from './components/Subjects.jsx'
import SubjectPage from './components/SubjectPage.jsx'
import TopicPage from './components/TopicPage.jsx'
import PYQPage from './components/PYQPage.jsx'
import SyllabusPage from './components/SyllabusPage.jsx'
import TestSetup from './components/TestSetup.jsx'
import TestRunner from './components/TestRunner.jsx'
import Results from './components/Results.jsx'

const EXAM_LIST = Object.values(EXAMS)

const NAV = [
  { path: '/subjects', label: TEXT.common.subjects, key: 'subjects' },
  { path: '/pyq', label: TEXT.common.pyqs, key: 'pyq' },
  { path: '/syllabus', label: TEXT.common.syllabus, key: 'syllabus' }
]

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState(null)
  const [theme, setTheme] = useState(currentTheme)

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); setMenuOpen(false); scrollToTop(true) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
    const onPointerDown = e => { if (!e.target.closest?.('.nav-inner')) setMenuOpen(false) }
    const desktop = window.matchMedia('(min-width: 901px)')
    const onDesktop = e => { if (e.matches) setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [menuOpen])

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
  const isHub = key === '' && !route.prefixed
  const ctxExamId = key === 'test' ? (session.test?.exam || route.examId)
    : key === 'results' ? (session.result?.test?.exam || route.examId)
    : route.examId
  const ctx = useMemo(() => ({ id: ctxExamId, exam: getExam(ctxExamId), href: makeHref(ctxExamId) }), [ctxExamId])
  const href = ctx.href

  let page
  if (isHub) page = <Hub />
  else if (key === '') page = <Home />
  else if (key === 'subjects') page = <Subjects />
  else if (key === 'subject') page = <SubjectPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'topic') page = <TopicPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'pyq') page = <PYQPage key={`${ctxExamId}-${route.query.get('year') || 'latest'}`} initialYear={route.query.get('year')} />
  else if (key === 'syllabus') page = <SyllabusPage />
  else if (key === 'setup') page = <TestSetup key={`${ctxExamId}-${route.parts[1]}-${route.parts[2]}`} mode={route.parts[1] || 'topic'} id={route.parts[2]} />
  else if (key === 'test') page = session.test ? <TestRunner /> : <Home />
  else if (key === 'results') page = session.result ? <Results /> : <Home />
  else page = <Home />

  const inTest = key === 'test' && session.test
  const themeLabel = TEXT.navigation.switchTheme(theme)

  return (
    <MotionConfig reducedMotion="user">
      <ExamContext.Provider value={ctx}>
        <div className="bg-scene" />
        <div className="bg-grid" />
        {!inTest && (
        <nav className="nav">
          <div className="nav-inner">
            <a className="brand" href="#/">
              <img className="brand-mark" src={TEXT.brand.logo} alt={TEXT.brand.logoAlt} />
              {TEXT.brand.name}<em>{TEXT.brand.accent}</em>
            </a>
            <button
              className="nav-burger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? TEXT.navigation.closeMenu : TEXT.navigation.menu}
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
            >{menuOpen ? TEXT.icons.close : TEXT.icons.menu}</button>
            <div id="nav-menu" className={`nav-links ${menuOpen ? 'open' : ''}`}>
              {!inTest && !isHub && NAV.map(n => {
                const active = key === n.key || (n.key === 'subjects' && (key === 'subject' || key === 'topic'))
                return (
                  <a key={n.path} href={href(n.path)} className={`nav-link ${active ? 'active' : ''}`}>
                    {active && <Glider id="nav-pill" className="nav-pill" />}
                    <span className="nav-label">{n.label}</span>
                  </a>
                )
              })}
              {!inTest && !isHub && <Magnetic strength={0.2}><a href={href('/setup/full')} className="nav-cta">{TEXT.navigation.fullMock}</a></Magnetic>}
              {!inTest && (
                <div className="exam-switch" aria-label={TEXT.navigation.chooseExam}>
                  {EXAM_LIST.map(exam => (
                    <a key={exam.id} href={makeHref(exam.id)('/')} className={`exam-pill ${!isHub && ctxExamId === exam.id ? 'active' : ''}`}>{exam.shortName}</a>
                  ))}
                </div>
              )}
            </div>
            <button
              className="theme-toggle"
              onClick={() => setTheme(toggleTheme())}
              aria-label={themeLabel}
              title={themeLabel}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >{theme === 'dark' ? TEXT.icons.sun : TEXT.icons.moon}</motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={route.path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {page}
            {!inTest && (
              <footer className="footer">
                <div className="container footer-inner">
                  <div>
                    <strong style={{ color: 'var(--text)' }}>{TEXT.brand.full}</strong> {TEXT.footer.tagline}
                    <div style={{ marginTop: 4 }}>{TEXT.footer.disclaimer}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 18 }}>
                    {EXAM_LIST.map(exam => <a key={exam.id} href={makeHref(exam.id)('/')}>{exam.shortName}</a>)}
                    <a href={href('/setup/full')}>{TEXT.common.mockTest}</a>
                  </div>
                </div>
              </footer>
            )}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              className="toast"
              style={{ x: '-50%' }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
              <span className="tick">{TEXT.icons.check}</span> {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </ExamContext.Provider>
    </MotionConfig>
  )
}
