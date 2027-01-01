import { useExam } from '../examContext.ts'
import { TEXT } from '../constants/text.ts'

// Branded fallback for unknown routes, and for /test or /results opened
// without a saved attempt on this device.
export default function NotFound({ reason = 'missing' }: { reason?: 'missing' | 'no-test' | 'no-result' }) {
  const { href } = useExam()
  const copy = TEXT.notFound[reason]
  return (
    <main className="page container">
      <div className="empty not-found">
        <div className="big" aria-hidden="true">404</div>
        <h1 className="not-found-title">{copy.title}</h1>
        <p className="not-found-body">{copy.body}</p>
        <div className="not-found-actions">
          <a href={href('/setup/full')} className="btn btn-primary">{TEXT.notFound.fullMock}</a>
          <a href={href('/subjects')} className="btn btn-ghost">{TEXT.notFound.practice}</a>
          <a href="/" className="btn btn-ghost">{TEXT.notFound.home}</a>
        </div>
      </div>
    </main>
  )
}
