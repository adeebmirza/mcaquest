export type AdmissionSource = { label: string; url: string }

export interface AdmissionFee {
  amount: number
  basis: 'first semester' | 'semester' | 'first year' | 'year' | 'on admission' | 'tuition per year'
  year?: number
  currency?: 'USD'
  source: AdmissionSource
  note?: string
}

export interface McaProgramme {
  id: string
  name: string
  shortName?: string
  photoId?: string
  location: string
  track?: string
  seats?: number
  fee?: AdmissionFee
  admissions?: AdmissionSource
  cutoffNote?: string
}

export interface AdmissionCycle {
  year: number
  rounds: { id: string; label: string; source?: AdmissionSource }[]
  source?: AdmissionSource
}

export interface AdmissionGuide {
  seatYear?: number
  sources: AdmissionSource[]
  programmes: McaProgramme[]
  categories: { id: string; label: string }[]
  cycles: AdmissionCycle[]
  cutoffFor: (programmeId: string, year: number, round: string, category: string) => AdmissionCutoff | undefined
}

export interface AdmissionCutoff {
  value: number
  caption?: string
  scale?: number
  opening?: number
  source?: AdmissionSource
}
