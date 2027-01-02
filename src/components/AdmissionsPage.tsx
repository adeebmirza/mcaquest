import { useState } from 'react'
import { TEXT } from '../constants/text.ts'
import { admissionGuides } from '../data/admissions/index.ts'
import { campusPhotos } from '../data/admissions/campusPhotos.ts'
import type { AdmissionSource } from '../data/admissions/types.ts'
import { makeHref } from '../router.ts'
import { IconCollege, IconExternal } from './icons.tsx'

const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })
const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const usDollars = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0 })
const sessionLabel = (year: number) => `${year}–${String(year + 1).slice(-2)}`

function SourceLink({ source, label }: { source: AdmissionSource; label?: string }) {
  return <a className="admission-source" href={source.url} target="_blank" rel="noopener noreferrer">
    {label ?? source.label}<IconExternal />
  </a>
}

export default function AdmissionsPage({ examId, examLabel }: { examId: string; examLabel: string }) {
  const guide = admissionGuides[examId]
  const text = TEXT.admissions
  const copy = text.exams[examId]
  const [cycleYear, setCycleYear] = useState(guide.cycles[0].year)
  const [roundId, setRoundId] = useState(guide.cycles[0].rounds[0].id)
  const [category, setCategory] = useState(guide.categories[0].id)
  const [search, setSearch] = useState('')
  const cycle = guide.cycles.find(option => option.year === cycleYear) ?? guide.cycles[0]
  const round = cycle.rounds.find(option => option.id === roundId) ?? cycle.rounds[0]
  const cutoffSource = round.source ?? cycle.source
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const visible = guide.programmes.filter(programme => {
    const searchable = [programme.name, programme.shortName, programme.location, programme.track].join(' ').toLowerCase()
    return words.every(word => searchable.includes(word))
  })
  const photoIds = [...new Set(guide.programmes.map(programme => programme.photoId ?? programme.id))]

  return (
    <main className="container page admissions-page">
      <header className="admissions-hero">
        <div>
          <div className="admission-eyebrow"><IconCollege />{text.eyebrow(examLabel)}</div>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>
        <nav className="admission-exams" aria-label={text.compareRoutes}>
          {Object.entries(text.exams).map(([routeId, entry]) => (
            <a key={routeId} href={makeHref(routeId)('/admissions')} aria-current={routeId === examId ? 'page' : undefined}>
              {entry.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="admissions-results" aria-labelledby="admissions-results-title">
        <div className="admission-controls">
          <div className="admission-results-heading">
            <h2 id="admissions-results-title">{copy.resultsTitle}</h2>
            <p>{copy.coverage}</p>
          </div>
          <div className="admission-filters">
            {guide.programmes.length > 1 && <label className="admission-search">{text.searchLabel}
              <input type="search" placeholder={text.searchPlaceholder} value={search} onChange={event => setSearch(event.target.value)} />
            </label>}
            <label>{text.cutoffYear}
              <select value={cycle.year} onChange={event => {
                const next = guide.cycles.find(option => option.year === Number(event.target.value))
                if (next) {
                  setCycleYear(next.year)
                  setRoundId(next.rounds[0].id)
                }
              }}>
                {guide.cycles.map(option => <option key={option.year} value={option.year}>{sessionLabel(option.year)}</option>)}
              </select>
            </label>
            <label>{copy.periodLabel}
              <select value={round.id} onChange={event => setRoundId(event.target.value)}>
                {cycle.rounds.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
              </select>
            </label>
            <label>{text.category}
              <select value={category} onChange={event => setCategory(event.target.value)}>
                {guide.categories.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
              </select>
            </label>
          </div>
          <div className="admission-cutoff-note">
            <p>{copy.cutoffNote}</p>
            {cutoffSource && <SourceLink source={cutoffSource} />}
          </div>
        </div>

        <p className="admission-count" role="status">{text.programmeCount(visible.length)}</p>
        {visible.length ? (
          <div className="admission-comparison">
            <div className="admission-columns" aria-hidden="true">
              <span>{text.instituteColumn}</span><span>{copy.cutoffHeading}</span><span>{text.feeColumn}</span>
            </div>
            <ul className="admission-programmes">
              {visible.map(programme => {
                const cutoff = guide.cutoffFor(programme.id, cycle.year, round.id, category)
                const photoId = programme.photoId ?? programme.id
                const photo = campusPhotos[photoId]
                const { fee } = programme
                return <li key={programme.id} className="admission-row">
                  <div className="admission-institute">
                    {photo ? (
                      <a className="admission-thumbnail" href={photo.source} target="_blank" rel="noopener noreferrer" aria-label={text.photoLink(programme.name, programme.location)}>
                        <img src={`/campuses/${photoId}.webp`} alt={text.photoAlt(programme.name, programme.location)} width={104} height={76} loading="lazy" decoding="async" />
                      </a>
                    ) : (
                      <span className="admission-thumbnail" aria-hidden="true"><IconCollege /></span>
                    )}
                    <div>
                      <h3>{programme.name}</h3>
                      <p>{[programme.location, programme.track ?? text.fallbackTrack].filter(Boolean).join(' · ')}</p>
                      {programme.seats !== undefined && <p>{text.seats(number.format(programme.seats))}{guide.seatYear && ` · ${sessionLabel(guide.seatYear)}`}</p>}
                      {programme.admissions && <SourceLink source={programme.admissions} />}
                    </div>
                  </div>
                  <div className="admission-metric">
                    <span className="admission-mobile-label">{copy.cutoffHeading}</span>
                    {cutoff ? <>
                      <div className="admission-value">{number.format(cutoff.value)}{cutoff.scale !== undefined && <span>{text.scoreScale(cutoff.scale)}</span>}</div>
                      {cutoff.opening !== undefined && <p>{text.openingRank(number.format(cutoff.opening))}</p>}
                      {cutoff.caption && <p>{cutoff.caption}</p>}
                    </> : <p className="admission-missing">{programme.cutoffNote ?? text.missingCutoff}</p>}
                    {cutoff?.source && <SourceLink source={cutoff.source} />}
                  </div>
                  <div className="admission-metric">
                    <span className="admission-mobile-label">{text.feeColumn}</span>
                    {fee ? <>
                      <div className="admission-value">{(fee.currency === 'USD' ? usDollars : rupees).format(fee.amount)}</div>
                      <p>{text.feePeriods[fee.basis]}{fee.year && ` · ${sessionLabel(fee.year)}`}</p>
                      {fee.note && <p>{fee.note}</p>}
                      <SourceLink source={fee.source} label={text.feeSchedule} />
                    </> : <p className="admission-missing">{text.missingFee}</p>}
                  </div>
                </li>
              })}
            </ul>
          </div>
        ) : (
          <div className="admission-empty">
            <p>{text.emptySearch(search.trim())}</p>
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => setSearch('')}>{text.clearSearch}</button>
          </div>
        )}
      </section>

      <section className="admission-references" aria-labelledby="admission-sources-title">
        <h2 id="admission-sources-title">{text.sourcesTitle}</h2>
        <ul>{guide.sources.map(source => <li key={source.url}><SourceLink source={source} /></li>)}</ul>
        <details className="admission-photo-credits">
          <summary>{text.photoCredits}</summary>
          <ul>{photoIds.map(id => {
            const photo = campusPhotos[id]
            return photo && <li key={id}>
              <SourceLink source={{ label: photo.title, url: photo.source }} /> {text.photoCreditByline(photo.author)} · <a href={photo.licenseUrl}>{photo.license}</a>
            </li>
          })}</ul>
          <p>{text.photoNote}</p>
        </details>
      </section>
    </main>
  )
}
