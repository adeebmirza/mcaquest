import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion'
import type { HTMLMotionProps, Variants } from 'framer-motion'

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const heroStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } }
}
export const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } }
}

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number; once?: boolean }

export function Reveal({ children, delay = 0, y = 18, className = '', once = true, ...rest }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-40px' }}
      transition={{ duration: 0.65, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

type StaggerProps = HTMLMotionProps<'div'> & { gap?: number }

export function Stagger({ children, className = '', gap = 0.07, ...rest }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }
}

export function Item({ children, className = '', ...rest }: HTMLMotionProps<'div'>) {
  return <motion.div className={className} variants={staggerItem} {...rest}>{children}</motion.div>
}

// Mouse-tracking spotlight: sets --mx / --my for the CSS radial highlight.
export function useSpotlight() {
  return (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
}

// Subtle magnetic pull toward the cursor for primary CTAs.
export function Magnetic({ children, strength = 0.25, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const onMove = (e: MouseEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <motion.span className={`magnetic ${className}`} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.span>
  )
}

// Animated number that counts up when scrolled into view.
export function Counter({ to, format = v => `${v}`, duration = 1.4, className = '' }: { to: number; format?: (v: number) => string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const [val, setVal] = useState<number>()
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration, ease: EASE, onUpdate: v => setVal(v) })
    return () => controls.stop()
  }, [inView, to, duration])
  return <span ref={ref} className={className}>{format(Math.round(val ?? to))}</span>
}

// Shared layout-animated glider for tab groups / nav pills.
export function Glider({ id, className = 'glider' }: { id: string; className?: string }) {
  return <motion.span layoutId={id} className={className} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
}
