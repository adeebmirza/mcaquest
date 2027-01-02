import { ADMISSIONS_TEXT } from '../../constants/admissions.ts'
import type { AdmissionGuide } from './types.ts'

const prospectus = {
  label: '2026–27 university prospectus',
  url: 'https://admission.jmi.ac.in/application/assets/pdfFile/prospectus/UniversityProspectus/University_Prospectus_2026_2027.pdf#page=35'
}
const results = { label: 'Jamia admission results', url: 'https://jmicoe.in/ResultAdmn.aspx' }
const categories = ['General', 'Muslim', 'Muslim OBC / Muslim ST', 'Muslim women', 'Candidates from Jammu & Kashmir', 'Kashmiri migrants', 'PwD']

const cutoffs: Record<string, Record<string, number>> = {
  '1': { General: 88, Muslim: 85, 'Muslim OBC / Muslim ST': 84, 'Muslim women': 83.25, 'Candidates from Jammu & Kashmir': 80.5, 'Kashmiri migrants': 36.25, PwD: 60.5 },
  '2': { General: 85, Muslim: 83.75, 'Muslim OBC / Muslim ST': 83.5, 'Muslim women': 81.25, PwD: 42.75 },
  '3': { General: 84.25, Muslim: 83.75, PwD: 33.5 }
}

export const jmiAdmissions: AdmissionGuide = {
  seatYear: 2026,
  programmes: [{
    id: 'jmi-mca', name: 'Jamia Millia Islamia', shortName: 'JMI', location: 'New Delhi', track: 'MCA (M54)', seats: 50,
    admissions: { label: 'MCA programme', url: 'https://www.jmi.ac.in/ACADEMICS/Departments/Department-Of-Computer-Science/Programmes/Courses/191' },
    fee: { amount: 11475, basis: 'year', year: 2026, source: prospectus }
  }],
  categories: categories.map(id => ({ id, label: id })),
  cycles: [{
    year: 2025,
    rounds: Object.keys(cutoffs).map(id => ({
      id,
      label: ADMISSIONS_TEXT.selectionList(id),
      source: {
        label: `2025–26 selection list ${id}`,
        url: `https://admission.jmi.ac.in/application/assets/uploadedResults/PG1/CDUP_M54_SL${id}.pdf#page=3`
      }
    }))
  }],
  sources: [prospectus, results],
  cutoffFor(_programmeId, _year, round, category) {
    const score = cutoffs[round]?.[category]
    return score === undefined ? undefined : { value: score, scale: 100 }
  }
}
