export const formatCompact = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`

export function formatDate(date: number | string, includeTime = false) {
  return new Date(date).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {})
  })
}

export function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = String(Math.floor(seconds / 60) % 60).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')
  return hours > 0 ? `${hours}:${minutes}:${secs}` : `${minutes}:${secs}`
}
