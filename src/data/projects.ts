import auroraLegacy from '@/assets/cinema/aurora-legacy.png'
import kyraTechnologies from '@/assets/cinema/kyra-technologies.png'

export const projects = [
  {
    slug: 'aiops',
    title: 'Enterprise AIOps Platform',
    status: 'Ongoing',
    summary: 'I helped form Fiuu’s AI operations team. We use AI to detect unusual activity across payment services and automate incident response.',
    outcomes: [
      'Engineers spend less time on manual incident response.',
      'Combined monitoring for new and legacy systems.',
      'Deployed AI agents to find information for engineers.',
    ],
    technologies: ['Python', 'LangChain', 'Azure AI', 'Kafka', 'Docker'],
  },
  {
    slug: 'data-streaming',
    title: 'Real-time Data Streaming Pipeline',
    status: 'Shipped',
    summary: 'I designed a platform that streams payment events to fraud monitoring systems, analytics tools and live dashboards.',
    outcomes: [
      'Payment events reach fraud monitoring in under a second.',
      'Transformed incoming events with KSQL for live analytics.',
      'Replaced fragile batch jobs with continuous data streams.',
    ],
    technologies: ['Kafka', 'KSQL', 'Python', 'MySQL', 'Docker'],
  },
  {
    slug: 'reporting',
    title: 'Automated BI & Reporting Suite',
    status: 'Shipped',
    summary: 'I replaced spreadsheets with interactive business intelligence dashboards for product, finance and compliance teams.',
    outcomes: [
      'Teams no longer prepare monthly reports by hand.',
      'Enabled teams to explore the data without engineering help.',
      'Gave reporting teams consistent data sources they could audit.',
    ],
    technologies: ['Python', 'SQL', 'R', 'PHP'],
  },
  {
    slug: 'access-management',
    title: 'Security & RBAC Modernization',
    status: 'Confidential',
    summary: 'I led the move to role-based access control for legacy systems and automated how teams grant and revoke access.',
    outcomes: [
      'Each service gets only the permissions its role needs.',
      'Automated onboarding and offboarding workflows.',
      'Made access logs available for audit reviews.',
    ],
    technologies: ['PHP', 'MySQL', 'Linux', 'Gearman', 'Cron'],
  },
]

export type Project = (typeof projects)[number]

export const publicProjects = [
  {
    name: 'Kyra Technologies',
    category: 'Software development',
    url: 'https://www.kyra-technologies.com/',
    image: kyraTechnologies,
  },
  {
    name: 'Aurora Legacy',
    category: 'Financial advisory',
    url: 'https://aurora-legacy.com/',
    image: auroraLegacy,
  },
]
