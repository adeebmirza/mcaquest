import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]
export const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } }
}
export const heroItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } }
}

export function Reveal({ children, delay = 0, y = 18, className = '', once = true, ...rest }) {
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

export function Stagger({ children, className = '', gap = 0.07, ...rest }) {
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

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }
}

export function Item({ children, className = '', ...rest }) {
  return <motion.div className={className} variants={staggerItem} {...rest}>{children}</motion.div>
}

// Mouse-tracking spotlight: sets --mx / --my for the CSS radial highlight.
export function useSpotlight() {
  return e => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
}

// Subtle magnetic pull toward the cursor for primary CTAs.
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const onMove = e => {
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
export function Counter({ to, format = v => `${v}`, duration = 1.4, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration, ease: EASE, onUpdate: v => setVal(v) })
    return () => controls.stop()
  }, [inView, to, duration])
  return <span ref={ref} className={className}>{format(Math.round(val))}</span>
}

// Shared layout-animated glider for tab groups / nav pills.
export function Glider({ id, className = 'glider' }) {
  return <motion.span layoutId={id} className={className} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
}