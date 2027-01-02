interface AdmissionPageText {
  label: string
  title: string
  description: string
  resultsTitle: string
  periodLabel: string
  cutoffHeading: string
  cutoffNote: string
  coverage: string
  seoTitle: string
  seoDescription: string
}

const exams: Record<string, AdmissionPageText> = {
  nimcet: {
    label: 'NIMCET',
    title: 'NIMCET MCA colleges, cutoffs & fees',
    description: 'Compare MCA seats, opening and closing ranks, and institute fees across NITs and IIITs.',
    resultsTitle: 'Compare MCA programmes',
    periodLabel: 'Round',
    cutoffHeading: 'Closing rank',
    cutoffNote: 'Use past closing ranks as a planning benchmark. A lower NIMCET rank is better. Each figure is for the selected category and round.',
    coverage: 'All 19 central counselling options, plus the University of Hyderabad’s separate NIMCET route.',
    seoTitle: 'NIMCET MCA Colleges, Cutoffs & Fees | MCAQuest',
    seoDescription: 'Compare NIMCET MCA colleges by seat count, category, opening and closing rank, and published fees. Includes NITs, IIITs and links to official counselling records.'
  },
  cuet: {
    label: 'CUET PG',
    title: 'CUET PG MCA universities, cutoffs & fees',
    description: 'Find universities that accept SCQP09 and compare published selection scores and programme fees.',
    resultsTitle: 'Compare MCA programmes',
    periodLabel: 'Round',
    cutoffHeading: 'Admission score',
    cutoffNote: 'Past scores are benchmarks. JNU reports its own merit score. Selection-list figures show the lowest score in the selected seat category.',
    coverage: 'Verified SCQP09 options from the 2026 cycle. University registration and programme eligibility apply.',
    seoTitle: 'CUET PG MCA Universities, Cutoffs & Fees | MCAQuest',
    seoDescription: 'Find universities that accept CUET PG SCQP09 for MCA. Compare published scores by category and round, programme fees, and official admission notices.'
  },
  jmi: {
    label: 'Jamia',
    title: 'Jamia MCA admission, cutoffs & fees',
    description: 'See what Jamia Millia Islamia charges for its MCA and how the entrance cutoff changed across published selection lists.',
    resultsTitle: 'MCA admission details',
    periodLabel: 'Selection list',
    cutoffHeading: 'Entrance cutoff',
    cutoffNote: 'Jamia publishes category-wise entrance marks for M54. These 2025–26 selection lists give a historical benchmark.',
    coverage: 'Two-year MCA at the Department of Computer Science. Jamia runs its own entrance test for M54.',
    seoTitle: 'Jamia MCA Admission, Cutoff Marks & Fees | MCAQuest',
    seoDescription: 'Check Jamia Millia Islamia MCA admission details, including M54 entrance cutoffs by category and selection list, seat intake, and the published annual fee.'
  }
}

export const ADMISSIONS_TEXT = {
  exams,
  homeLink: 'Colleges, cutoffs & fees',
  hubHeading: 'MCA college admissions',
  eyebrow: (exam: string) => `${exam} admissions`,
  compareRoutes: 'Compare admission routes',
  searchLabel: 'Find a programme',
  searchPlaceholder: 'College, city or specialisation',
  cutoffYear: 'Cutoff year',
  category: 'Category',
  instituteColumn: 'Institute & programme',
  feeColumn: 'Published fee',
  feeSchedule: 'Fee schedule',
  sourceLabels: {
    feeSchedule: 'Official fee schedule',
    cutoff: 'Official cutoff',
    ntaMapping: 'NTA programme mapping'
  },
  fallbackTrack: 'MCA',
  missingCutoff: 'No figure for this selection',
  missingFee: 'Fee figure unverified',
  emptySearch: (search: string) => `No programmes match “${search}”.`,
  clearSearch: 'Clear search',
  sourcesTitle: 'Official references',
  photoCredits: 'Campus photo credits',
  photoCreditByline: (author: string) => `by ${author}`,
  photoNote: 'Photos are cropped and resized for thumbnails.',
  photoLink: (name: string, location: string) => `Photo and credits for ${name}, ${location}`,
  photoAlt: (name: string, location: string) => `${name} campus in ${location}`,
  programmeCount: (count: number) => `${count} ${count === 1 ? 'programme' : 'programmes'}`,
  seats: (count: string) => `${count} seats`,
  openingRank: (rank: string) => `Opening rank ${rank}`,
  scoreScale: (scale: number) => ` / ${scale}`,
  round: (id: string) => `Round ${id}`,
  specialRound: 'Special round',
  offlineCounselling: 'Offline counselling',
  selectionList: (id: string) => `List ${id}`,
  feePeriods: {
    'first semester': 'First Semester',
    'semester': 'Semester',
    'first year': 'First Year',
    'year': 'Year',
    'on admission': 'On Admission',
    'tuition per year': 'Tuition per Year'
  },
  directoryDescription: 'Published cutoffs, programme fees and official admission references'
}
