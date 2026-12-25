import { createContext, useContext } from 'react'

// Value: { id: 'nimcet'|'cuet', exam: <data bundle>, href(path) }
export const ExamContext = createContext(null)
export const useExam = () => useContext(ExamContext)