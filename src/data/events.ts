export type CareerEvent = {
  title: string
  date: string
  detail: string
  highlights: string[]
} & (
  | { kind: 'Roles'; grade: (typeof grades)[number]; summary: string }
  | { kind: 'Awards' | 'Education' }
)

/** Fiuu grades in ascending order. */
export const grades = ['Intern', 'E1', 'E2', 'E3', 'M2'] as const

export const events: CareerEvent[] = [
  {
    title: 'AIOps Associate Manager (M2)',
    date: 'Now',
    kind: 'Roles',
    grade: 'M2',
    summary: 'Lead the AI engineering team',
    detail: 'Fiuu',
    highlights: [
      'Lead the AI engineering team and own the AIOps roadmap.',
      'Guide work across data platforms, machine learning, AI assistants, automation and payment reliability.',
      'Launched an AI analytics assistant with access rules built into the data layer.',
      'Created the framework that moved key workflows to a lower-cost, AI-assisted automation platform.',
      'Built planning tools that show leaders their priorities, team capacity and AI spending.',
    ],
  },
  {
    title: 'Fiuu Recognition Award',
    date: 'August 2026',
    kind: 'Awards',
    detail: 'Innovation Champion',
    highlights: [
      'Led AI product development from concept to delivery.',
      'Built a live fraud detection and risk alert system and a real-time financial intelligence dashboard.',
    ],
  },
  {
    title: 'Senior AIOps Engineer (E3)',
    date: 'April 2026',
    kind: 'Roles',
    grade: 'E3',
    summary: 'Put fraud models into daily use',
    detail: 'Promotion at Fiuu',
    highlights: [
      'Brought machine learning scores and streaming rules into the daily work of fraud analysts.',
      'Made payment alerts more reliable, from the first signal to confirmed recovery, and added uptime reports for audits.',
      'Built a deployment framework for streaming jobs.',
      'Led projects across teams, guided technical decisions and mentored junior engineers.',
    ],
  },
  {
    title: 'AIOps Engineer (E2)',
    date: 'April 2025',
    kind: 'Roles',
    grade: 'E2',
    summary: 'Built checks for card fee errors',
    detail: 'Promotion at Fiuu',
    highlights: [
      'Helped move high-volume reports to a lakehouse, away from the databases that take payments.',
      'Extended payment monitoring to the network edge.',
      'Built checks that compare expected card fees with actual invoices.',
    ],
  },
  {
    title: 'Fiuu Recognition Award',
    date: 'November 2024',
    kind: 'Awards',
    detail: 'Innovation Champion',
    highlights: ['Recognized for developing AI and machine learning solutions that improved operational efficiency.'],
  },
  {
    title: 'AIOps Engineer (E1)',
    date: 'September 2023',
    kind: 'Roles',
    grade: 'E1',
    summary: 'Helped start the AIOps team',
    detail: 'Role change at Fiuu',
    highlights: [
      'Helped establish the AIOps department and grow the team from 2 to 10 people.',
      'Designed and deployed machine learning models for fraud detection.',
      'Built live data streams, language model tools for several departments and automations that saved more than 100 hours.',
    ],
  },
  {
    title: 'DevSecOps Engineer (E1)',
    date: 'September 2022',
    kind: 'Roles',
    grade: 'E1',
    summary: 'Built a hub for 20+ dashboards',
    detail: 'Full-time at Fiuu',
    highlights: [
      'Built a business intelligence portal with more than 20 dashboards.',
      'Modernized legacy systems and introduced role-based access controls.',
      'Automated reports, alerts and other recurring work.',
    ],
  },
  {
    title: 'Monash University Malaysia',
    date: 'July 2022',
    kind: 'Education',
    detail: 'Bachelor of Computer Science',
    highlights: [
      'Specialized in Advanced Computer Science with a minor in Data Science.',
      'Graduated with a CGPA of 3.62 and a weighted average mark of 77.39%.',
    ],
  },
  {
    title: 'Data Analyst',
    date: 'December 2021',
    kind: 'Roles',
    grade: 'Intern',
    summary: 'Built a reconciliation dashboard',
    detail: 'Internship at Fiuu',
    highlights: [
      'Built a reconciliation dashboard that, with later automation, cut manual work for the finance team by 90%.',
      'Created interactive dashboards and automated reports from cleaned, reliable data.',
    ],
  },
  {
    title: 'Monash High Achiever Award',
    date: 'February 2019',
    kind: 'Awards',
    detail: 'Academic excellence',
    highlights: ['Received the Monash High Achiever Award for academic performance.'],
  },
  {
    title: 'Sunway College',
    date: 'December 2018',
    kind: 'Education',
    detail: 'Monash University Foundation Year',
    highlights: ['Completed the Monash University Foundation Year (MUFY) with a GPA of 4.0 and an average score of 90.88%.'],
  },
  {
    title: 'Sunway College Special Scholarship',
    date: 'December 2017',
    kind: 'Awards',
    detail: 'Scholarship',
    highlights: ['Recognized for academic excellence and extracurricular achievements.'],
  },
]
