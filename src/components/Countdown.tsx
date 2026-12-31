import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExam } from '../examContext.ts'
import { TEXT } from '../constants/text.ts'

export default function Countdown() {
  const { exam } = useExam()
  const target = new Date(exam.EXAM.examDate).getTime()
  const diff = () => {
    const ms = Math.max(0, target - Date.now())
    return {
      days: Math.floor(ms / 86400000),
      hours: Math.floor(ms / 3600000) % 24,
      mins: Math.floor(ms / 60000) % 60,
      secs: Math.floor(ms / 1000) % 60
    }
  }
  const [t, setT] = useState(diff)
  useEffect(() => {
    setT(diff())
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  const cells = TEXT.countdown.units.map(({ key, label }) => [t[key as keyof typeof t], label])
  return (
    <div className="countdown">
      <span className="cd-label">{TEXT.countdown.label(exam.shortName, exam.EXAM.dateLabel)}</span>
      {cells.map(([v, u]) => (
        <div className="cd-cell" key={u}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={v}
              className="cd-num"
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {String(v).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
          <div className="cd-unit">{u}</div>
        </div>
      ))}
    </div>
  )
}
