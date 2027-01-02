import { ADMISSIONS_TEXT } from '../../constants/admissions.ts'
import type { AdmissionFee, AdmissionGuide, AdmissionSource, McaProgramme } from './types.ts'

const nta = { label: 'NTA participating universities', url: 'https://exams.nta.nic.in/cuet-pg/participating-universities/' }
const central = { label: 'NTA central university programme mappings', url: 'https://exams.nta.nic.in/cuet-pg/participating-universities/central-university/' }
const ntaMapping = 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/'
const bhuCutoffs = { label: 'BHU cutoff portal', url: 'https://admission.bhu.ac.in/en/cutoff/PG/2026' }
const bhuFees = 'https://storage.bhu.ac.in/strapi-media/uploads/PG_Bulletin_2026_Final_compressed_51f86ccb53.pdf#page=43'
const jnuProspectus = 'https://jnuee.jnu.ac.in/2026/E-Prospectus_for_PG_programme_2026-27.pdf'
const bbauProgrammes = 'https://bbau.ac.in/departments/computer-science/?tab=programs'
const himachalSelfFinanced = 'https://www.cuhimachal.ac.in/admin/assets/uploads/docs/20260612130327c528714c73.pdf'
const himachalRegular = 'https://www.cuhimachal.ac.in/admin/assets/uploads/docs/20260630133516c66cf9a57f.pdf'
const tripuraSelection = 'https://tripurauniv.ac.in/site/images/contentpdf/1750238527_list_of_candidates_selected_for_provisional_admission_to_mca_for_the_academic_year_2025_2026.pdf'
const ggvSelection = 'https://www.ggu.ac.in/media/notices/cuet-pg-admission-2025-merit-list-notices-etc/Provisinally_Selected_for_MCA_14_Jul_2025.pdf'

function fee(amount: number, basis: AdmissionFee['basis'], url: string, year?: number, note?: string): AdmissionFee {
  return { amount, basis, year, note, source: { label: ADMISSIONS_TEXT.sourceLabels.feeSchedule, url } }
}

function mapping(file: string): AdmissionSource {
  return { label: ADMISSIONS_TEXT.sourceLabels.ntaMapping, url: ntaMapping + file + '.pdf' }
}

const pondicherryMapping = mapping('2025/12/202512291215946616')
const pondicherryFee = fee(34672, 'first semester', 'https://admissions.pondiuni.edu.in/api/uploads/2026-27/brochures/PG__PG_Diploma_Information_1780652750.pdf#page=13', 2026, 'Regular mode. The brochure lists ₹69,344 for self-financed mode.')
const programmes: McaProgramme[] = [
  { id: 'du', name: 'University of Delhi', shortName: 'DU', location: 'Delhi', track: 'Department of Computer Science',
    admissions: { label: 'MCA admissions', url: 'https://cs.du.ac.in/admission/mca/' },
    fee: fee(24617, 'on admission', 'https://cs.du.ac.in/uploads/admissions/2026-27/Fee-Structure-MCA_2026-27.pdf', 2026) },
  { id: 'jnu', name: 'Jawaharlal Nehru University', shortName: 'JNU', location: 'New Delhi',
    admissions: { label: 'PG prospectus', url: jnuProspectus + '#page=31' },
    fee: fee(216, 'tuition per year', jnuProspectus + '#page=83', 2026, 'University charges and deposits are listed separately.') },
  { id: 'bhu', name: 'Banaras Hindu University', shortName: 'BHU', location: 'Varanasi, Uttar Pradesh', track: 'Department of Computer Science',
    admissions: { label: 'PG admission bulletin', url: bhuFees },
    fee: fee(2000, 'semester', bhuFees, 2026, 'Programme fee listed in the bulletin.') },
  { id: 'bhu-paid', name: 'Banaras Hindu University', shortName: 'BHU', photoId: 'bhu', location: 'Varanasi, Uttar Pradesh', track: 'Department of Computer Science · Paid seats',
    admissions: { label: 'PG admission bulletin', url: bhuFees },
    fee: fee(67000, 'semester', bhuFees, 2026) },
  { id: 'bhu-south', name: 'Banaras Hindu University', shortName: 'BHU RGSC', location: 'Barkachha, Mirzapur', track: 'Rajiv Gandhi South Campus · Special fee',
    admissions: { label: 'PG admission bulletin', url: bhuFees },
    fee: fee(67000, 'semester', bhuFees, 2026) },
  { id: 'pondi', name: 'Pondicherry University', shortName: 'PU', location: 'Puducherry', track: 'Puducherry campus · MCA',
    admissions: pondicherryMapping, fee: pondicherryFee },
  { id: 'pondi-karaikal', name: 'Pondicherry University', shortName: 'PU', location: 'Karaikal', track: 'Karaikal campus · MCA',
    admissions: pondicherryMapping, fee: pondicherryFee },
  { id: 'tezpur', name: 'Tezpur University', shortName: 'TU', location: 'Tezpur, Assam', track: 'MCA · 30% of seats via CUET PG in 2026',
    admissions: { label: 'MCA admission routes', url: 'https://www.tezu.ernet.in/adm26/' },
    fee: fee(25993, 'on admission', 'https://www.tezu.ernet.in/adm26/notice/Prospectus2026.pdf', 2026, 'Includes ₹5,000 refundable caution deposit.') },
  { id: 'assam', name: 'Assam University', shortName: 'AUS', location: 'Silchar, Assam', track: 'Self-financed MCA',
    admissions: mapping('2025/12/20251218272988092'),
    fee: fee(75920, 'on admission', 'https://www.aus.ac.in/wp-content/uploads/2025/06/PGUG-Prospectus-2025_compressed.pdf#page=101', 2025, 'Exam fees are charged separately.') },
  { id: 'bbau', name: 'Babasaheb Bhimrao Ambedkar University', shortName: 'BBAU', location: 'Lucknow, Uttar Pradesh',
    admissions: mapping('2025/12/202512141462605526'),
    fee: fee(3000, 'semester', bbauProgrammes, undefined, 'Paid seats are listed at ₹25,000 per semester.') },
  { id: 'cuap', name: 'Central University of Andhra Pradesh', shortName: 'CUAP', location: 'Anantapur, Andhra Pradesh',
    admissions: mapping('2025/12/202512191735619468'),
    fee: fee(57950, 'first semester', 'https://cuap.ac.in/wp-content/uploads/2026/05/PG-Fee-Structure-for-AY-2026-27-2.pdf#page=9', 2026) },
  { id: 'cuh', name: 'Central University of Haryana', shortName: 'CUH', location: 'Mahendragarh, Haryana',
    admissions: mapping('2025/12/202512141253550783') },
  { id: 'cuhp', name: 'Central University of Himachal Pradesh', shortName: 'CUHP', location: 'Himachal Pradesh', track: 'Regular MCA',
    admissions: mapping('2025/12/20251214342413074'),
    fee: fee(13850, 'on admission', himachalRegular, 2026) },
  { id: 'cuhp-sf', name: 'Central University of Himachal Pradesh', shortName: 'CUHP', photoId: 'cuhp', location: 'Himachal Pradesh', track: 'Self-financed MCA',
    admissions: { label: 'PG admissions', url: 'https://www.cuhimachal.ac.in/index.php/Student_corner/pg_admission' },
    fee: fee(50000, 'semester', himachalSelfFinanced, 2026) },
  { id: 'cuk', name: 'Central University of Karnataka', shortName: 'CUK', location: 'Kalaburagi, Karnataka',
    admissions: mapping('2025/12/202512171454772881') },
  { id: 'dhsgsu', name: 'Dr. Harisingh Gour Vishwavidyalaya', shortName: 'DHSGSU', location: 'Sagar, Madhya Pradesh',
    admissions: mapping('2025/12/20251214557122566'),
    fee: fee(16105, 'first semester', 'https://dhsgsu.edu.in/images/admission_cell/Admission_session_2026-27/Postgraduation/PG-Admission-Brochure-2026-27.pdf#page=25', 2026, 'The ₹1,200 examination fee is collected separately.') },
  { id: 'ggv', name: 'Guru Ghasidas Vishwavidyalaya', shortName: 'GGV', location: 'Bilaspur, Chhattisgarh',
    admissions: mapping('2025/12/202512141997017202'),
    fee: fee(16850, 'first semester', 'https://ggu.ac.in/media/notices/cuet-pg-admission-2025-merit-list-notices-etc/MCA_Offline_Counseling_10.7.25.pdf', 2025) },
  { id: 'igntu', name: 'Indira Gandhi National Tribal University', shortName: 'IGNTU', location: 'Amarkantak, Madhya Pradesh', track: 'Main campus · MCA',
    admissions: mapping('2025/12/202512141132344892') },
  { id: 'igntu-manipur', name: 'Indira Gandhi National Tribal University', shortName: 'IGNTU RCM', location: 'Manipur', track: 'Regional Campus Manipur · MCA',
    admissions: mapping('2025/12/202512141132344892') },
  { id: 'mgahv', name: 'Mahatma Gandhi Antarrashtriya Hindi Vishwavidyalaya', shortName: 'MGAHV', location: 'Wardha, Maharashtra',
    admissions: mapping('2025/12/2025121462091775') },
  { id: 'manipur', name: 'Manipur University', shortName: 'MU', location: 'Canchipur, Manipur',
    admissions: mapping('2026/01/20260107239675859') },
  { id: 'nehu', name: 'North-Eastern Hill University', shortName: 'NEHU', location: 'Tura, Meghalaya',
    admissions: mapping('2025/12/20251216444963978'),
    fee: fee(15100, 'first semester', 'https://www.nehu.ac.in/public/assets/files/announcements/20250718104849_MCA_Merit-List-and-1st_Waiting-List_2025.pdf', 2025, 'Course and development fees. Hostel is billed separately.') },
  { id: 'rgu', name: 'Rajiv Gandhi University', shortName: 'RGU', location: 'Doimukh, Arunachal Pradesh',
    admissions: mapping('2025/12/202512141580864176') },
  { id: 'sikkim', name: 'Sikkim University', shortName: 'SU', location: 'Sikkim',
    admissions: mapping('2026/01/20260113444065854') },
  { id: 'sau', name: 'South Asian University', shortName: 'SAU', location: 'New Delhi',
    admissions: mapping('2026/02/202602181817841004'),
    fee: { ...fee(600, 'semester', 'https://admissions.sau.int/fee-details/', undefined, 'SAARC student rate in US dollars. Admission charges are separate.'), currency: 'USD' } },
  { id: 'tripura', name: 'Tripura University', location: 'Suryamaninagar, Tripura',
    admissions: mapping('2025/12/202512141430420793'),
    fee: fee(23150, 'first semester', 'https://tripurauniv.ac.in/site/images/pdf/tripura-university-eprospectus-2026-27.pdf#page=81', 2026) }
]

interface ScoreRound {
  scores: Partial<Record<string, number>>
  source: AdmissionSource
  caption?: string
  scale?: number
}

function scoreRound(scores: ScoreRound['scores'], url: string, caption?: string, scale: number | null = 300, label = ADMISSIONS_TEXT.sourceLabels.cutoff) {
  return { scores, source: { label, url }, caption, scale: scale ?? undefined }
}

const bhuRounds: Record<string, Record<string, ScoreRound>> = {
  bhu: {
    '1': scoreRound({ UR: 211, OBC: 198, EWS: 205, SC: 178, ST: 154, PwD: 122 }, bhuCutoffs.url, 'BHU · C2'),
    '2': scoreRound({ UR: 204, OBC: 194, EWS: 199, SC: 164, ST: 126, PwD: 99 }, bhuCutoffs.url, 'BHU · C2'),
    '3': scoreRound({ UR: 204, OBC: 193, EWS: 199, SC: 161, ST: 122, PwD: 91 }, bhuCutoffs.url, 'BHU · C2'),
    '4': scoreRound({ UR: 203, OBC: 193, EWS: 199, SC: 161, ST: 119, PwD: 75 }, bhuCutoffs.url, 'BHU · C2')
  },
  'bhu-paid': {
    '1': scoreRound({ UR: 204, OBC: 196, EWS: 203, SC: 170, ST: 138 }, bhuCutoffs.url, 'BHU · C2'),
    '2': scoreRound({ UR: 201, OBC: 192, EWS: 197, SC: 164, ST: 125 }, bhuCutoffs.url, 'BHU · C2'),
    '3': scoreRound({ UR: 201, OBC: 192, EWS: 196, SC: 161, ST: 120 }, bhuCutoffs.url, 'BHU · C2'),
    '4': scoreRound({ UR: 199, OBC: 192, EWS: 196, SC: 158, ST: 113 }, bhuCutoffs.url, 'BHU · C2')
  },
  'bhu-south': {
    '1': scoreRound({ UR: 201, OBC: 195, EWS: 200, SC: 166, ST: 130, PwD: 112 }, bhuCutoffs.url, 'BHU · C2'),
    '2': scoreRound({ UR: 199, OBC: 192, EWS: 198, SC: 161, ST: 123, PwD: 96 }, bhuCutoffs.url, 'BHU · C2'),
    '3': scoreRound({ UR: 198, OBC: 190, EWS: 196, SC: 158, ST: 118, PwD: 83 }, bhuCutoffs.url, 'BHU · C2'),
    '4': scoreRound({ UR: 197, OBC: 189, EWS: 195, SC: 154, ST: 108, PwD: 69 }, bhuCutoffs.url, 'BHU · C2')
  }
}

const scores: Record<number, Record<string, Record<string, ScoreRound>>> = {
  2026: {
    ...bhuRounds,
    du: {
      '1': scoreRound({ UR: 228, OBC: 212, EWS: 216, SC: 194, ST: 162, PwD: 135, KM: 104 }, 'https://admission.uod.ac.in/userfiles/downloads/2026/16062026_PG_Minimum_Allocation_Scores_Round1.pdf#page=55', 'DU · C1'),
      '2': scoreRound({ UR: 226, OBC: 208, EWS: 211, SC: 183, ST: 158 }, 'https://admission.uod.ac.in/userfiles/downloads/2026/Revised_PG_Minimum_Allocation_Scores_Round2.pdf#page=44', 'DU · C1')
    },
    jnu: {
      '1': scoreRound({ UR: 77.33333, OBC: 73.33333, EWS: 73.66667, SC: 66, ST: 55.66667, PwD: 42 }, 'https://jnuee.jnu.ac.in/2026/MA_MSC_MCA_two_year_cutoff_List1_2026.pdf', 'JNU merit score', null),
      '2': scoreRound({ UR: 75.33333, OBC: 72, SC: 65.66667, PwD: 39 }, 'https://jnuee.jnu.ac.in/2026/MAMSCMCA_Two_year_cutoff_List2_2026.pdf', 'JNU merit score', null),
      '3': scoreRound({ UR: 71.66667, OBC: 69.33333, SC: 65.33333 }, 'https://jnuee.jnu.ac.in/2026/MAMSCMCA_Two_year_cutoff_List3_2026.pdf', 'JNU merit score', null)
    },
    pondi: {
      '1': scoreRound({ UR: 181, OBC: 170, EWS: 176, SC: 153, ST: 130, PwD: 104 }, 'https://admissions.pondiuni.edu.in/api/uploads/2026-27/merit/PG-3521_PY_1781881144.pdf', 'Open intake · lowest selected score', 300, 'Provisional selection list')
    },
    'cuhp-sf': {
      '1': scoreRound({ UR: 122, OBC: 101, SC: 89 }, himachalSelfFinanced + '#page=3', 'Lowest selected score', 300, 'Provisional selection list')
    },
    cuhp: {
      '4': scoreRound({ UR: 131, OBC: 115, EWS: 126, SC: 111 }, himachalRegular + '#page=3', 'Lowest selected score', 300, 'Provisional selection list')
    }
  },
  2025: {
    bhu: {
      '1': scoreRound({ UR: 210, OBC: 194, EWS: 196, SC: 154, ST: 112, PwD: 117 }, 'https://bhu.ac.in/Images/files/bhu-pg-2025-rounde-1-cutoff.pdf#page=33', 'BHU · C2')
    },
    'bhu-paid': {
      '1': scoreRound({ UR: 204, OBC: 192, EWS: 192, SC: 153, ST: 100 }, 'https://bhu.ac.in/Images/files/bhu-pg-2025-rounde-1-cutoff.pdf#page=33', 'BHU · C2')
    },
    'bhu-south': {
      '1': scoreRound({ UR: 195, OBC: 188, EWS: 191, SC: 150, ST: 98, PwD: 106 }, 'https://bhu.ac.in/Images/files/bhu-pg-2025-rounde-1-cutoff.pdf#page=33', 'BHU · C2')
    },
    du: {
      '1': scoreRound({ UR: 227, OBC: 210, EWS: 215, SC: 188, ST: 136, PwD: 131 }, 'https://admission.uod.ac.in/2025/userfiles/downloads/18062025_PG_Admission_Allocation_Round1.pdf#page=60', 'DU · C1')
    },
    tripura: {
      '1': scoreRound({ UR: 85, OBC: 82, EWS: 69, SC: 32, ST: 27 }, tripuraSelection, 'Lowest selected score', 300, 'Provisional selection list')
    },
    ggv: {
      offline: scoreRound({ UR: 88, OBC: 60, EWS: 40, SC: 45, ST: 63 }, ggvSelection, 'Lowest provisional admission score', 300, 'Offline counselling list')
    }
  }
}

export const cuetAdmissions: AdmissionGuide = {
  programmes,
  cycles: [
    { year: 2026, rounds: ['1', '2', '3', '4'].map(id => ({ id, label: ADMISSIONS_TEXT.round(id) })) },
    { year: 2025, rounds: [{ id: '1', label: ADMISSIONS_TEXT.round('1') }, { id: 'offline', label: ADMISSIONS_TEXT.offlineCounselling }] }
  ],
  categories: [
    { id: 'UR', label: 'Unreserved (UR)' },
    { id: 'OBC', label: 'OBC-NCL' },
    { id: 'EWS', label: 'EWS' },
    { id: 'SC', label: 'SC' },
    { id: 'ST', label: 'ST' },
    { id: 'PwD', label: 'PwD' },
    { id: 'KM', label: 'Kashmiri migrants' }
  ],
  sources: [nta, central, bhuCutoffs, { label: 'JNU cutoff archive', url: 'https://jnuee.jnu.ac.in/JNUCutoff2026.html' }, { label: 'GGSIPU CUET vacancy rules', url: 'https://www.ipu.ac.in/adm2026/adm2026br/br280126pgprg/ch02.pdf#page=4' }],
  cutoffFor(programmeId, year, round, category) {
    const row = scores[year]?.[programmeId]?.[round]
    const value = row?.scores[category]
    if (value === undefined || !row) return undefined
    return { value, scale: row.scale, source: row.source, caption: row.caption }
  }
}
