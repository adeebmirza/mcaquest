import { cuetAdmissions } from './cuet.ts'
import { jmiAdmissions } from './jmi.ts'
import { nimcetAdmissions } from './nimcet.ts'
import type { AdmissionGuide } from './types.ts'

export const admissionGuides: Record<string, AdmissionGuide> = {
  nimcet: nimcetAdmissions,
  cuet: cuetAdmissions,
  jmi: jmiAdmissions
}
