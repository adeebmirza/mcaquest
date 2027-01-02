import { ADMISSIONS_TEXT } from '../../constants/admissions.ts'
import { nimcetRanks } from './nimcetRanks.ts'
import type { AdmissionCycle, AdmissionFee, AdmissionGuide, McaProgramme } from './types.ts'

const portal = { label: 'NIMCET counselling portal', url: 'https://nimcet.admissions.nic.in/' }
const archive = { label: 'Official opening and closing ranks archive', url: 'https://nimcet.admissions.nic.in/or-cr/' }
const seats = { label: 'NIMCET 2026 seat matrix', url: 'https://cdnbbsr.s3waas.gov.in/s33e6260b81898beacda3d16db379ed329/uploads/2026/02/20260227675863253.pdf' }
const hyderabadAdmissions = { label: 'University of Hyderabad MCA admissions', url: 'https://acad.uohyd.ac.in/MCA26.html' }

const rounds = [
  ...['1', '2', '3'].map(id => ({ id, label: ADMISSIONS_TEXT.round(id) })),
  { id: 'special', label: ADMISSIONS_TEXT.specialRound }
]

const cycles: AdmissionCycle[] = [
  {
    year: 2026,
    rounds,
    source: { label: '2026 rank report', url: 'https://admissions.nic.in/NIMCET/applicant/report/orcrreport.aspx?enc=Nm7QwHILXclJQSv2YVS+7iUIz8JyIWCPpFJb+8Fe2c8KQtESVOYEyi4NgOBvgeUT' }
  },
  {
    year: 2025,
    rounds,
    source: { label: '2025 rank report', url: 'https://admissions.nic.in/NIMCET/applicant/report/orcrreport.aspx?boardid=155012521' }
  }
]

function firstSemester(amount: number, url: string, note: string, year = 2026): AdmissionFee {
  return { amount, basis: 'first semester', year, note, source: { label: ADMISSIONS_TEXT.sourceLabels.feeSchedule, url } }
}

const dayScholar = 'Day-scholar fee.'
const kurukshetraUrl = 'https://nitkkr.ac.in/wp-content/uploads/2026/05/MCA-3-YEAR-FEE-STRUCTURE-2026-27.pdf'
const patnaRegular = firstSemester(104250, 'https://drive.google.com/file/d/1lqdJOpCSKd3qby9H91XhE8vefpIr4hBs/view', 'Institute fee. Schedule applies from 2024–25 onward.', 2024)
const patnaSelfFinanced = firstSemester(179250, 'https://drive.google.com/file/d/1lqWSLl3w1NNDKf9TtrIA5MZH4OohReY-/view', 'Institute fee. Schedule applies from 2024–25 onward.', 2024)

const programmes: McaProgramme[] = [
  { id: 'trichy', name: 'NIT Tiruchirappalli', shortName: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', seats: 115,
    fee: firstSemester(104650, 'https://www.nitt.edu/home/academics/fees_section/pg_courses_fee_structure/MCA%202026.pdf', 'Institute fee for Open, EWS and OBC. SC and ST pay ₹69,650.') },
  { id: 'allahabad', name: 'MNNIT Allahabad', location: 'Prayagraj, Uttar Pradesh', seats: 116,
    fee: firstSemester(59000, 'https://mnnit.ac.in/images/newstories/2026/notices/fee_structure.pdf#page=11', 'Day-scholar fee, after the published ₹12,000 hostel deduction.') },
  { id: 'warangal', name: 'NIT Warangal', location: 'Warangal, Telangana', seats: 58,
    fee: firstSemester(77500, 'https://www.nitw.ac.in/admissions/pg-fee-structure-refund-policy/', 'Institute fee, including ₹35,000 tuition.') },
  { id: 'delhi', name: 'NIT Delhi', location: 'Delhi', track: 'Regular MCA', seats: 10,
    fee: firstSemester(86700, 'https://media.nitdelhi.ac.in/uploads/web_media/Fee-structure-MCA-Regular@nitdelhieaadaf6a-6cd5-4cfb-bb2b-1b5e9e2e16f9.pdf', 'Day-scholar fee for General, OBC and EWS. SC, ST and PwD pay ₹51,700.') },
  { id: 'delhi-sf', name: 'NIT Delhi', photoId: 'delhi', location: 'Delhi', track: 'Self-financed MCA', seats: 15,
    fee: firstSemester(161700, 'https://media.nitdelhi.ac.in/uploads/web_media/Fee-structure-MCA-Self-financed_sponsored@nitdelhi86dc28f4-0a12-4592-9cdc-6b775dafed94.pdf', dayScholar) },
  { id: 'kurukshetra', name: 'NIT Kurukshetra', location: 'Kurukshetra, Haryana', track: 'Regular MCA', seats: 64,
    fee: firstSemester(86400, kurukshetraUrl, 'Includes a triple-occupancy hostel room.') },
  { id: 'kurukshetra-sf', name: 'NIT Kurukshetra', photoId: 'kurukshetra', location: 'Kurukshetra, Haryana', track: 'Self-financed MCA', seats: 42,
    fee: firstSemester(151400, kurukshetraUrl + '#page=2', 'Includes a triple-occupancy hostel room.') },
  { id: 'manit', name: 'MANIT Bhopal', shortName: 'NIT Bhopal', location: 'Bhopal, Madhya Pradesh', seats: 115,
    fee: firstSemester(59500, 'https://www.manit.ac.in/sites/default/files/addmissionsection/Revised_MANIT_Fee_details_26-27.pdf', dayScholar) },
  { id: 'jamshedpur', name: 'NIT Jamshedpur', location: 'Jamshedpur, Jharkhand', seats: 115,
    fee: firstSemester(79000, 'https://nitjsr.ac.in/backend/uploads/admissions/NOTICE_CCMTCCMNNIMCET_2025.pdf#page=2', 'Institute fee for General, EWS and OBC. SC, ST and PwD pay ₹44,000.', 2025) },
  { id: 'patna-ai', name: 'NIT Patna', photoId: 'patna', location: 'Patna, Bihar', track: 'MCA in AI & IoT', seats: 40, fee: patnaRegular },
  { id: 'patna-ai-sf', name: 'NIT Patna', photoId: 'patna', location: 'Patna, Bihar', track: 'MCA in AI & IoT · Self-financed', seats: 40, fee: patnaSelfFinanced },
  { id: 'patna-dsi', name: 'NIT Patna', photoId: 'patna', location: 'Patna, Bihar', track: 'MCA in Data Sciences & Informatics', seats: 40, fee: patnaRegular },
  { id: 'patna-dsi-sf', name: 'NIT Patna', photoId: 'patna', location: 'Patna, Bihar', track: 'MCA in Data Sciences & Informatics · Self-financed', seats: 40, fee: patnaSelfFinanced },
  { id: 'raipur', name: 'NIT Raipur', location: 'Raipur, Chhattisgarh', seats: 110,
    fee: firstSemester(84180, 'https://www.nitrr.ac.in/downloads/fees/Fees_2026/Fee%20Structure%202026-27.pdf#page=8', 'Institute fee before any applicable waiver.') },
  { id: 'agartala', name: 'NIT Agartala', location: 'Agartala, Tripura', seats: 60,
    fee: firstSemester(56825, 'https://nita.ac.in/SN_28-07-2026_ProvisionalRegistration-NIMCET2026_admin.pdf', 'Provisional amount in the reporting notice.') },
  { id: 'meghalaya', name: 'NIT Meghalaya', location: 'Sohra, Meghalaya', seats: 20,
    fee: firstSemester(61450, 'https://www.nitm.ac.in/nitm_files/forms/fee-structures/fee-structure/fee-structure-aut-26-new-admission-pdf030544.pdf', 'Institute fee. SC, ST and PwD pay ₹26,450.') },
  { id: 'iiit-bhopal', name: 'IIIT Bhopal', location: 'Bhopal, Madhya Pradesh', seats: 90,
    fee: { amount: 301952, basis: 'first year', year: 2026, note: 'Institute fee including one-time charges.', source: { label: ADMISSIONS_TEXT.sourceLabels.feeSchedule, url: 'https://iiitbhopal.ac.in/Document/Admission%202026-27/MCA%20Fee%20Structure%202026-27.pdf' } } },
  { id: 'gandhinagar', name: 'IIIT Vadodara', location: 'Gandhinagar, Gujarat', track: 'Gandhinagar campus · MCA', seats: 120,
    fee: firstSemester(157720, 'https://iiitvadodara.ac.in/upload_sk/Phy_Gnd_NIMCET_GNC.pdf#page=2', 'Institute fee before counselling payments are credited.') },
  { id: 'diu', name: 'IIIT Vadodara', location: 'Diu', track: 'International Campus–Diu · MCA', seats: 90,
    fee: firstSemester(157720, 'https://iiitvadodara.ac.in/upload_sk/Diu_Fee_IIITV.pdf', 'Institute fee before boarding, lodging and transport.') },
  { id: 'hyderabad', name: 'University of Hyderabad', shortName: 'UoH', location: 'Hyderabad, Telangana', track: 'MCA · Separate university counselling', seats: 40,
    cutoffNote: 'See the university’s separate counselling notices.',
    admissions: hyderabadAdmissions,
    fee: firstSemester(32980, 'https://acad.uohyd.ac.in/downloads/fees_2026_27.pdf#page=23', 'University fee including refundable deposits.') }
]

export const nimcetAdmissions: AdmissionGuide = {
  seatYear: 2026,
  programmes,
  cycles,
  categories: ['Open', 'OBC-NCL', 'Gen-EWS', 'SC', 'ST', 'Open (PwD)', 'OBC-NCL (PwD)', 'Gen-EWS (PwD)', 'SC (PwD)', 'ST (PwD)'].map(id => ({ id, label: id })),
  sources: [portal, seats, archive, { label: 'GGSIPU separate counselling cutoffs', url: 'https://ipu.admissions.nic.in/cut-off-2026-27/' }],
  cutoffFor(programmeId, year, round, category) {
    const rank = nimcetRanks[year]?.[programmeId]?.[round]?.[category]
    return rank && { value: rank[1], opening: rank[0] }
  }
}
