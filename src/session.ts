import type { Test, TestConfig, TestResult } from './types.ts'

// Session for the active test and last result. Mirrored to localStorage so a
// refresh or a deep link to /test or /results can restore the attempt.
export const session: { test: Test | null; config: TestConfig | null; result: TestResult | null } = {
  test: null,
  config: null,
  result: null
}

export interface TestProgress {
  answers: (number | null)[]
  marked: number[]
  visited: number[]
  idx: number
  endAt: number
}

interface ActiveTest {
  test: Test
  config: TestConfig | null
  progress?: TestProgress
}

const ACTIVE_KEY = 'mcaquest-active-test-v1'
const RESULT_KEY = 'mcaquest-last-result-v1'

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch { return null }
}
function write(key: string, value: unknown) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch { /* storage full or blocked: persistence is best effort */ }
}

const validTest = (t: unknown): t is Test =>
  Boolean(t && typeof t === 'object' && Array.isArray((t as Test).questions) && (t as Test).questions.length > 0)

// Called when a new test starts.
export function startTest(test: Test, config: TestConfig | null) {
  session.test = test
  session.config = config
  write(ACTIVE_KEY, { test, config } satisfies ActiveTest)
}

export function saveProgress(progress: TestProgress) {
  if (!session.test) return
  write(ACTIVE_KEY, { test: session.test, config: session.config, progress } satisfies ActiveTest)
}

export function loadProgress(): TestProgress | null {
  const saved = read<ActiveTest>(ACTIVE_KEY)
  if (!saved || !validTest(saved.test) || !sameTest(saved.test, session.test)) return null
  const p = saved.progress
  if (!p || !Array.isArray(p.answers) || p.answers.length !== saved.test.questions.length) return null
  return p
}

function sameTest(a: Test, b: Test | null) {
  if (!b || a.questions.length !== b.questions.length || a.title !== b.title) return false
  return a.questions.every((q, i) => q.q === b.questions[i].q)
}

export function saveResult(result: TestResult) {
  session.result = result
  write(RESULT_KEY, result)
  write(ACTIVE_KEY, null)
}

// Restore the active test and last result after a full page load.
export function restoreSession() {
  if (!session.test) {
    const saved = read<ActiveTest>(ACTIVE_KEY)
    if (saved && validTest(saved.test)) {
      session.test = saved.test
      session.config = saved.config ?? null
    }
  }
  if (!session.result) {
    const saved = read<TestResult>(RESULT_KEY)
    if (saved && validTest(saved.test) && Array.isArray(saved.answers) && saved.analysis) session.result = saved
  }
}

export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent('forge-toast', { detail: msg }))
}
