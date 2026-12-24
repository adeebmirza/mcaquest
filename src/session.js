// In-memory session for the active test and last result (survives hash navigation).
export const session = {
  test: null,
  config: null,
  result: null
}

export function toast(msg) {
  window.dispatchEvent(new CustomEvent('forge-toast', { detail: msg }))
}