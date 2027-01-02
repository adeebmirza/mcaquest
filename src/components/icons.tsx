import type { SVGProps } from 'react'

const props: SVGProps<SVGSVGElement> = {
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

export const IconBolt = ({ filled = false }: { filled?: boolean }) => (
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
export const IconInstall = () => (
  <svg {...props}><path d="M12 3v10" /><path d="m8 9 4 4 4-4" /><path d="M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3" /></svg>
)

export const IconShareIos = () => (
  <svg {...props}><path d="M12 3v12" /><path d="m8 7 4-4 4 4" /><path d="M7 11H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" /></svg>
)

export const IconDots = () => (
  <svg {...props}><circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" /><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none" /></svg>
)

export const IconPlusSquare = () => (
  <svg {...props}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8" /><path d="M8 12h8" /></svg>
)

export const IconCompass = () => (
  <svg {...props}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></svg>
)

export const IconMenuLines = () => (
  <svg {...props}><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></svg>
)

export const IconOffline = () => (
  <svg {...props}><path d="M5 12.5a7 7 0 0 1 11.6-5.3" /><path d="M19 12.5a7 7 0 0 1-.6 2.8" /><path d="M8.5 15.5a3.5 3.5 0 0 1 5-3.1" /><path d="M12 19h.01" /><path d="m3 3 18 18" /></svg>
)

export const IconExpand = () => (
  <svg {...props}><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M16 3h3a2 2 0 0 1 2 2v3" /><path d="M8 21H5a2 2 0 0 1-2-2v-3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
)

export const IconCollege = () => (
  <svg {...props}><path d="M3 9h18L12 3 3 9Zm1 11h16M6 10v7m4-7v7m4-7v7m4-7v7" /></svg>
)

export const IconExternal = () => (
  <svg {...props} width={14} height={14}><path d="M13 5h6v6m0-6-8 8" /><path d="M11 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" /></svg>
)
