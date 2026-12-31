import type { Test, TestConfig, TestResult } from './types.ts'

// In-memory session for the active test and last result (survives hash navigation).
export const session: { test: Test | null; config: TestConfig | null; result: TestResult | null } = {
  test: null,
  config: null,
  result: null
}

export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent('forge-toast', { detail: msg }))
}
