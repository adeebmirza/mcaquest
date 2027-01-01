import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { TEXT } from '../constants/text.ts'
import type { ComponentType } from 'react'
import { subscribePwa, pwaSnapshot, canPrompt, installHidden, platformInfo, promptInstall } from '../pwa.ts'
import {
  IconInstall, IconShareIos, IconDots, IconPlusSquare, IconCompass,
  IconMenuLines, IconOffline, IconExpand, IconBolt
} from './icons.tsx'

const STEP_ICONS: Record<string, ComponentType> = {
  share: IconShareIos, dots: IconDots, plus: IconPlusSquare,
  install: IconInstall, compass: IconCompass, menu: IconMenuLines
}
const PERK_ICONS: Record<string, ComponentType> = { bolt: IconBolt, offline: IconOffline, expand: IconExpand }

function usePwaState() {
  useSyncExternalStore(subscribePwa, pwaSnapshot, pwaSnapshot)
  return { hidden: installHidden(), promptable: canPrompt() }
}

function platformKey({ os, browser }: ReturnType<typeof platformInfo>) {
  if (os === 'ios') return browser === 'safari' ? 'ios' : 'iosOther'
  if (os === 'android') {
    if (browser === 'samsung') return 'androidSamsung'
    if (browser === 'firefox') return 'androidFirefox'
    return 'androidChrome'
  }
  if (os === 'mac') {
    if (browser === 'safari') return 'macSafari'
    if (browser === 'firefox') return 'desktopFirefox'
    return 'macBrowser'
  }
  if (browser === 'firefox') return 'desktopFirefox'
  return 'desktopBrowser'
}

export function InstallButton({ onOpen }: { onOpen: () => void }) {
  const { hidden } = usePwaState()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted || hidden) return null
  return (
    <button
      className="install-btn"
      onClick={onOpen}
      aria-label={TEXT.install.navTitle}
      title={TEXT.install.navTitle}
    >
      <IconInstall />
      <span className="install-btn-label">{TEXT.install.navLabel}</span>
    </button>
  )
}

export function InstallFooterLink({ onOpen }: { onOpen: () => void }) {
  const { hidden } = usePwaState()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted || hidden) return null
  return <button className="footer-install" onClick={onOpen}>{TEXT.install.footerLink}</button>
}

export function InstallSheet({ onClose }: { onClose: () => void }) {
  const { promptable } = usePwaState()
  const [busy, setBusy] = useState(false)
  const [fallback, setFallback] = useState<'none' | 'dismissed' | 'unavailable'>('none')
  const dialogRef = useRef<HTMLDivElement>(null)
  const t = TEXT.install
  const plat = t.platforms[platformKey(platformInfo())]
  const showSteps = !promptable || fallback !== 'none'

  useEffect(() => {
    dialogRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const install = async () => {
    setBusy(true)
    const outcome = await promptInstall()
    setBusy(false)
    if (outcome === 'accepted') onClose()
    else setFallback(outcome === 'dismissed' ? 'dismissed' : 'unavailable')
  }

  return (
    <motion.div
      className="modal-scrim"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="modal install-modal"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
        tabIndex={-1}
        ref={dialogRef}
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <button className="install-close" onClick={onClose} aria-label={t.close}>{TEXT.icons.close}</button>
        <div className="install-head">
          <img className="install-icon" src="/icon-512.png" alt="" width="56" height="56" />
          <div>
            <h3>{t.title}</h3>
            <p>{t.subtitle}</p>
          </div>
        </div>
        <div className="install-perks">
          {t.perks.map(perk => {
            const Icon = PERK_ICONS[perk.icon]
            return (
              <div className="install-perk" key={perk.label}>
                <span className="install-perk-ico"><Icon /></span>
                <strong>{perk.label}</strong>
                <small>{perk.hint}</small>
              </div>
            )
          })}
        </div>
        {promptable && fallback === 'none' && (
          <>
            <button className="btn btn-primary install-cta" onClick={install} disabled={busy}>
              <IconInstall />{busy ? t.installing : t.installNow}
            </button>
            <p className="install-note">{t.promptNote}</p>
          </>
        )}
        {fallback !== 'none' && (
          <p className="install-note dismissed">{fallback === 'dismissed' ? t.dismissedNote : t.unavailableNote}</p>
        )}
        {showSteps && (
          <div className="install-steps-card">
            <div className="install-steps-head">
              <span>{t.thisDevice}</span>
              <strong>{plat.label}</strong>
            </div>
            <ol className="install-steps">
              {plat.steps.map((step, i) => {
                const Icon = STEP_ICONS[step.icon]
                return (
                  <li key={i}>
                    <span className="install-step-n">{i + 1}</span>
                    <span className="install-step-ico">{Icon && <Icon />}</span>
                    <span>{step.text}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        )}
        <details className="install-others">
          <summary>{t.otherPlatforms}<span className="install-caret" aria-hidden="true">▾</span></summary>
          <div className="install-others-body">
            {t.otherGroups.map(group => (
              <div className="install-other-group" key={group.label}>
                <strong>{group.label}</strong>
                {group.keys.map(key => (
                  <div className="install-other-block" key={key}>
                    {group.keys.length > 1 && <em>{t.platforms[key as keyof typeof t.platforms].label}</em>}
                    <ol>
                      {t.platforms[key as keyof typeof t.platforms].steps.map((step, i) => <li key={i}>{step.text}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </details>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>{t.done}</button>
        </div>
      </motion.div>
    </motion.div>
  )
}