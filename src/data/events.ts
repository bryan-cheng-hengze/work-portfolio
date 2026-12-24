export interface CareerEvent {
  title: string
  date: string
  kind: 'Roles' | 'Awards' | 'Education'
  detail: string
  highlights: string[]
  /** Position on the career chart. Two roles can share a grade. */
  grade?: (typeof grades)[number]
}

/** Fiuu grades in ascending order. */
export const grades = ['Intern', 'E1', 'E2', 'E3', 'M2'] as const

export const events: CareerEvent[] = [
  {
    title: 'AIOps Associate Manager (M2)',
    date: 'Now',
    kind: 'Roles',
    grade: 'M2',
    detail: 'Fiuu',
    highlights: [
      'Own the AIOps product roadmap.',
      'Build and lead the AI engineering team.',
      'Scale AI platforms across Fiuu.',
      'Work with stakeholders on AI strategy.',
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
    detail: 'Promotion at Fiuu',
    highlights: [
      'Led AI and machine learning projects across teams and guided technical decisions.',
      'Mentored junior engineers.',
    ],
  },
  {
    title: 'AIOps Engineer (E2)',
    date: 'April 2025',
    kind: 'Roles',
    grade: 'E2',
    detail: 'Promotion at Fiuu',
    highlights: ['Promoted to a mid-level role in recognition of my contributions and broader responsibilities.'],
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
    detail: 'Role change at Fiuu',
    highlights: [
      'Helped establish and grow the AIOps department.',
      'Led development of machine learning solutions and automated complex workflows.',
    ],
  },
  {
    title: 'DevSecOps Engineer (E1)',
    date: 'September 2022',
    kind: 'Roles',
    grade: 'E1',
    detail: 'Full-time at Fiuu',
    highlights: [
      'Developed business intelligence tools and automated recurring work.',
      'Modernized legacy systems and introduced role-based access controls.',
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
    detail: 'Internship at Fiuu',
    highlights: ['Worked with data analytics and visualization tools to build automated reports and interactive dashboards.'],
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
