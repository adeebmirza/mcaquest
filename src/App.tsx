import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { session } from './session.ts'
import { Glider, Magnetic, EASE } from './motion.tsx'
import { ExamContext } from './examContext.ts'
import { EXAMS, getExam } from './data/exams.ts'
import { makeHref, parsePath } from './router.ts'
import { applySeo, pageSeo, SITE } from './seo.ts'
import { initSmoothScroll, destroySmoothScroll, scrollToTop } from './scroll.ts'
import { currentTheme, toggleTheme } from './theme.ts'
import { TEXT } from './constants/text.ts'
import type { TestMode } from './types.ts'
import Hub from './components/Hub.tsx'
import Home from './components/Home.tsx'
import AdmissionsPage from './components/AdmissionsPage.tsx'
import TabBar from './components/TabBar.tsx'
import { InstallButton, InstallSheet, InstallFooterLink } from './components/InstallApp.tsx'
import { IconBack } from './components/icons.tsx'
const Subjects = lazy(() => import('./components/Subjects.tsx'))
const SubjectPage = lazy(() => import('./components/SubjectPage.tsx'))
import TopicPage from './components/TopicPage.tsx'
const PYQPage = lazy(() => import('./components/PYQPage.tsx'))
const SyllabusPage = lazy(() => import('./components/SyllabusPage.tsx'))
const NotesIndex = lazy(() => import('./components/NotesIndex.tsx'))
import NotesPage from './components/NotesPage.tsx'
const TestSetup = lazy(() => import('./components/TestSetup.tsx'))
const TestRunner = lazy(() => import('./components/TestRunner.tsx'))
const Results = lazy(() => import('./components/Results.tsx'))
import NotFound from './components/NotFound.tsx'

const EXAM_LIST = Object.values(EXAMS)
const EXAM_HUE = Object.fromEntries(TEXT.hub.cards.map(c => [c.id, c.hue]))

const NAV = [
  { path: '/subjects', label: TEXT.common.subjects, key: 'subjects' },
  { path: '/notes', label: TEXT.common.notes, key: 'notes' },
  { path: '/pyq', label: TEXT.common.pyqs, key: 'pyq' },
  { path: '/syllabus', label: TEXT.common.syllabus, key: 'syllabus' },
  { path: '/admissions', label: TEXT.common.admissions, key: 'admissions' }
]

export default function App() {
  const [route, setRoute] = useState(() => parsePath())
  const [menuOpen, setMenuOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [theme, setTheme] = useState(currentTheme)

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  useEffect(() => {
    const onNav = () => { setRoute(parsePath()); setMenuOpen(false); scrollToTop(true) }
    window.addEventListener('popstate', onNav)
    window.addEventListener('app:navigate', onNav)
    return () => {
      window.removeEventListener('popstate', onNav)
      window.removeEventListener('app:navigate', onNav)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onPointerDown = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest?.('.nav-inner')) setMenuOpen(false) }
    const desktop = window.matchMedia('(min-width: 901px)')
    const onDesktop = (e: MediaQueryListEvent) => { if (e.matches) setMenuOpen(false) }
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
    let t: ReturnType<typeof setTimeout> | undefined
    const onToast = (e: Event) => {
      setToastMsg((e as CustomEvent<string>).detail)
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

  const backTopic = key === 'topic' ? ctx.exam.getTopic(route.parts[1]) : null
  const backHref = key === 'subject' ? href('/subjects')
    : key === 'topic' ? href(backTopic ? `/subject/${backTopic.subject.id}` : '/subjects')
    : key === 'notes' ? href('/notes')
    : key === 'setup' ? href('/')
    : null

  useEffect(() => {
    if (key !== 'pyq') return
    const exam = getExam(ctxExamId)
    const y = Number(route.parts[1] || route.query.get('year'))
    const year = exam.PYQ_YEARS.includes(y) ? y : exam.PYQ_YEARS[0]
    const target = `/${ctxExamId}/pyq/${year}/`
    if (location.pathname !== target) history.replaceState(null, '', target)
  }, [key, ctxExamId, route])

  useEffect(() => {
    const exam = getExam(ctxExamId)
    let seo
    if (isHub) seo = pageSeo({ kind: 'hub' })
    else if (key === '') seo = pageSeo({ kind: 'home', exam })
    else if (key === 'syllabus') seo = pageSeo({ kind: 'syllabus', exam })
    else if (key === 'admissions' && route.parts.length === 1) seo = pageSeo({ kind: 'admissions', exam })
    else if (key === 'subjects') seo = pageSeo({ kind: 'subjects', exam })
    else if (key === 'subject' && exam.getSubject(route.parts[1])) seo = pageSeo({ kind: 'subject', exam, subject: exam.getSubject(route.parts[1]) })
    else if (key === 'topic' && exam.getTopic(route.parts[1])) seo = pageSeo({ kind: 'topic', exam, topic: exam.getTopic(route.parts[1]) })
    else if (key === 'notes' && route.parts[1] && exam.getTopic(route.parts[1])) seo = pageSeo({ kind: 'notes', exam, topic: exam.getTopic(route.parts[1]) })
    else if (key === 'notes') seo = pageSeo({ kind: 'notes-index', exam })
    else if (key === 'pyq') {
      const y = Number(route.parts[1] || route.query.get('year'))
      seo = pageSeo({ kind: 'pyq', exam, year: exam.PYQ_YEARS.includes(y) ? y : exam.PYQ_YEARS[0] })
    } else if (key === 'setup' && route.parts[1] === 'full') seo = pageSeo({ kind: 'setup', exam })
    else seo = pageSeo({ kind: 'other', exam })
    applySeo(seo)
  }, [key, isHub, ctxExamId, route])

  let page
  if (isHub) page = <Hub />
  else if (key === '') page = <Home />
  else if (key === 'subjects') page = <Subjects />
  else if (key === 'subject') page = <SubjectPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'topic') page = <TopicPage key={route.parts[1]} id={route.parts[1]} />
  else if (key === 'pyq') page = <PYQPage key={`${ctxExamId}-${route.parts[1] || 'latest'}`} initialYear={route.parts[1] || route.query.get('year')} />
  else if (key === 'syllabus') page = <SyllabusPage />
  else if (key === 'admissions' && route.parts.length === 1) page = <AdmissionsPage key={ctxExamId} examId={ctxExamId} examLabel={ctx.exam.shortName} />
  else if (key === 'notes') page = route.parts[1] ? <NotesPage key={`${ctxExamId}-${route.parts[1]}`} id={route.parts[1]} /> : <NotesIndex />
  else if (key === 'setup') page = <TestSetup key={`${ctxExamId}-${route.parts[1]}-${route.parts[2]}`} mode={(route.parts[1] || 'topic') as TestMode} id={route.parts[2]} />
  else if (key === 'test') page = session.test ? <TestRunner /> : <NotFound reason="no-test" />
  else if (key === 'results') page = session.result ? <Results /> : <NotFound reason="no-result" />
  else page = <NotFound />

  const inTest = key === 'test' && session.test
  const themeLabel = TEXT.navigation.switchTheme(theme)

  return (
    <MotionConfig reducedMotion="user">
      <ExamContext.Provider value={ctx}>
        <div className="bg-scene" />
        <div className="bg-grid" />
        {!inTest && (
        <nav className={`nav ${isHub ? 'nav-hub' : ''}`} aria-label={TEXT.navigation.main}>
          <div className="nav-inner">
            {backHref && (
              <a className="appbar-back" href={backHref} aria-label={TEXT.navigation.back}><IconBack /></a>
            )}
            <a className="brand" href="/">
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
                  <a key={n.path} href={href(n.path)} className={`nav-link ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
                    {active && <Glider id="nav-pill" className="nav-pill" />}
                    <span className="nav-label">{n.label}</span>
                  </a>
                )
              })}
              {!inTest && !isHub && <Magnetic strength={0.2}><a href={href('/setup/full')} className="nav-cta">{TEXT.navigation.fullMock}</a></Magnetic>}
              {!inTest && (
                <div className="exam-switch" aria-label={TEXT.navigation.chooseExam}>
                  {EXAM_LIST.map(exam => (
                    <a key={exam.id} href={makeHref(exam.id)('/')} className={`exam-pill hue-${EXAM_HUE[exam.id]} ${!isHub && ctxExamId === exam.id ? 'active' : ''}`}>
                      <span className="exam-dot" aria-hidden="true" />{exam.shortName}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <InstallButton onOpen={() => { setMenuOpen(false); setInstallOpen(true) }} />
            <button
              className="theme-toggle"
              onClick={() => setTheme(toggleTheme())}
              aria-label={themeLabel}
              title={themeLabel}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={theme}
                  suppressHydrationWarning
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >{theme === 'dark' ? TEXT.icons.sun : TEXT.icons.moon}</motion.span>
              </AnimatePresence>
            </button>
          </div>
          {!isHub && (
            <div className="appbar-exams">
              <div className="exam-switch" aria-label={TEXT.navigation.chooseExam}>
                {EXAM_LIST.map(exam => (
                  <a key={exam.id} href={makeHref(exam.id)('/')} className={`exam-pill hue-${EXAM_HUE[exam.id]} ${ctxExamId === exam.id ? 'active' : ''}`}>
                    <span className="exam-dot" aria-hidden="true" />{exam.shortName}
                  </a>
                ))}
              </div>
            </div>
          )}
        </nav>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={route.path}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <Suspense fallback={<main className="page container" aria-busy="true" />}>
              {page}
            </Suspense>
            {!inTest && (
              <footer className="footer">
                <div className="container footer-inner">
                  <div>
                    <strong style={{ color: 'var(--text)' }}>{TEXT.brand.full}</strong> {TEXT.footer.tagline}
                    <div style={{ marginTop: 4 }}>{TEXT.footer.disclaimer}</div>
                    <div style={{ marginTop: 8 }}>
                      {TEXT.footer.builtBy}{' '}
                      <a href={SITE.maker.url} target="_blank" rel="noopener" style={{ color: 'var(--amber)' }}>{SITE.maker.name}</a>
                      {' · '}{TEXT.footer.uiBy}{' '}
                      <a href={SITE.maker.uiUrl} target="_blank" rel="noopener" style={{ color: 'var(--amber)' }}>{SITE.maker.ui}</a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 18 }}>
                    {EXAM_LIST.map(exam => <a key={exam.id} href={makeHref(exam.id)('/')}>{exam.shortName}</a>)}
                    <a href={href('/setup/full')}>{TEXT.common.mockTest}</a>
                    <InstallFooterLink onOpen={() => setInstallOpen(true)} />
                    <a href="https://github.com/adeebmirza/mcaquest/issues" target="_blank" rel="noopener noreferrer">{isHub ? TEXT.footer.contact : TEXT.footer.reportIssue}</a>
                  </div>
                </div>
              </footer>
            )}
          </motion.div>
        </AnimatePresence>
        {!inTest && !isHub && <TabBar routeKey={key} />}
        <AnimatePresence>
          {installOpen && <InstallSheet onClose={() => setInstallOpen(false)} />}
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
