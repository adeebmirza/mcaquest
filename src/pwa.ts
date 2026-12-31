interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()

const emit = () => listeners.forEach(fn => fn())

export function initPwa() {
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault()
    deferredPrompt = e as BeforeInstallPromptEvent
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    installed = true
    emit()
    window.dispatchEvent(new CustomEvent('forge-toast', { detail: 'MCAQuest installed — find it on your home screen' }))
  })
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    })
  }
}

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || window.matchMedia('(display-mode: minimal-ui)').matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true
}

export function platformInfo() {
  const ua = navigator.userAgent
  const iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const android = /Android/.test(ua)
  const os = iOS ? 'ios' : android ? 'android' : /Mac/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'windows' : /Linux|Ubuntu/.test(ua) ? 'linux' : 'other'
  const safari = /Safari/.test(ua) && !/Chrome|CriOS|Chromium|Edg|EdgiOS|FxiOS|Firefox|OPR|SamsungBrowser/.test(ua)
  const firefox = /Firefox|FxiOS/.test(ua)
  const samsung = /SamsungBrowser/.test(ua)
  const edge = /Edg|EdgiOS/.test(ua)
  const chrome = /Chrome|CriOS|Chromium/.test(ua) && !edge && !samsung
  const browser = safari ? 'safari' : firefox ? 'firefox' : samsung ? 'samsung' : edge ? 'edge' : chrome ? 'chrome' : 'other'
  return { os, browser }
}

export function canPrompt() {
  return !!deferredPrompt
}

export function installHidden() {
  return installed || isStandalone()
}

export function subscribePwa(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function pwaSnapshot() {
  return `${canPrompt()}|${installHidden()}`
}

export async function promptInstall() {
  if (!deferredPrompt) return 'unavailable'
  const prompt = deferredPrompt
  deferredPrompt = null
  emit()
  try {
    await prompt.prompt()
    const { outcome } = await prompt.userChoice
    return outcome
  } catch {
    return 'unavailable'
  }
}
