export interface EducationItem {
  title: string
  institution?: string
  type: 'education' | 'certification'
  icon: string
  /** Certifications: who issued it, e.g. 'Siemens'. Shown under the title when set. */
  issuer?: string
  /** Year completed, e.g. '2024'. */
  year?: string
  /** Link to the certificate or a verification page. Adds a "Verify" link when set. */
  credentialUrl?: string
}

export const educationItems: EducationItem[] = [
  {
    title: 'Electrical and Computer Engineering (B.Sc.)',
    institution: 'Addis Ababa Science and Technology University',
    type: 'education',
    icon: 'GraduationCap',
  },
  {
    title: 'Industrial Automation ',
    institution: 'Akaki Polytechnic College',
    type: 'education',
    icon: 'Factory',
  },
  {
    title: 'PLC Qualifications',
    type: 'certification',
    icon: 'Settings',
  },
  {
    title: 'Siemens Certifications',
    type: 'certification',
    icon: 'Award',
  },
  {
    title: 'Applied Electronics',
    type: 'certification',
    icon: 'Zap',
  },
  {
    title: 'Pneumatic and Hydraulic Control',
    type: 'certification',
    icon: 'Gauge',
  },
]
