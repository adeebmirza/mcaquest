import { TEXT } from '../constants/text.ts'
import type { ExamBundle } from '../types.ts'

export default function ExamPatternTable({ exam }: { exam: ExamBundle }) {
  const { EXAM } = exam
  return (
    <table className="pattern-table">
      <thead>
        <tr>{TEXT.examPattern.headers.map(header => <th key={header}>{header}</th>)}</tr>
      </thead>
      <tbody>
        {EXAM.sections.map(section => {
          const subject = exam.getSubject(section.subject)!
          return (
            <tr key={section.subject}>
              <td><span style={{ color: `var(--${subject.color})`, marginRight: 8 }}>{subject.icon}</span>{subject.name}</td>
              <td className="num">{section.q}</td>
              <td className="num" style={{ color: 'var(--green)' }}>{TEXT.common.positiveMarks(section.marks)}</td>
              <td className="num" style={{ color: 'var(--red)' }}>{TEXT.common.negativeMarks(section.neg)}</td>
              <td className="num">{section.total}</td>
              <td className="num">
                <span className="share-cell">
                  <span className="share-bar" aria-hidden="true"><i style={{ width: `${(section.total / EXAM.totalMarks) * 100}%`, background: `var(--${subject.color})` }} /></span>
                  {Math.round((section.total / EXAM.totalMarks) * 100)}%
                </span>
              </td>
            </tr>
          )
        })}
        <tr>
          <td><strong>{TEXT.examPattern.total}</strong></td>
          <td className="num"><strong>{EXAM.totalQuestions}</strong></td>
          <td></td><td></td>
          <td className="num" style={{ color: 'var(--amber)' }}><strong>{EXAM.totalMarks}</strong></td>
          <td className="num"><strong>100%</strong></td>
        </tr>
      </tbody>
    </table>
  )
}
