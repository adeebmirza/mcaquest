import { createContext, useContext } from 'react'
import type { ExamBundle } from './types.ts'

export interface ExamContextValue {
  id: string
  exam: ExamBundle
  href: (path: string) => string
}

export const ExamContext = createContext<ExamContextValue | null>(null)
export const useExam = () => useContext(ExamContext)!
