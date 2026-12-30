const props = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false
}

export const IconHome = () => (
  <svg {...props}><path d="m3 9.5 9-7 9 7V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M9 22v-8h6v8" /></svg>
)

export const IconBook = () => (
  <svg {...props}><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z" /></svg>
)

export const IconBolt = ({ filled = false }) => (
  <svg {...props} fill={filled ? 'currentColor' : 'none'} strokeWidth={filled ? 1 : 1.8}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" /></svg>
)

export const IconFile = () => (
  <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>
)

export const IconList = () => (
  <svg {...props}><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" /></svg>
)

export const IconBack = () => (
  <svg {...props} width={24} height={24} strokeWidth={2}><path d="m15 18-6-6 6-6" /></svg>
)