export type GoalStatus = 'in-progress' | 'planned' | 'completed'

interface Horizon {
  category: string
  horizon: string
  goals: { title: string, description: string, status: GoalStatus }[]
}

export const roadmap: Horizon[] = [
  {
    category: 'Reached',
    horizon: '2026',
    goals: [
      {
        title: 'Machine learning in production',
        description: 'Put risk models into the daily work of the people who use them.',
        status: 'completed',
      },
      {
        title: 'Data platform at scale',
        description: 'Helped move heavy reporting to a lakehouse fed by live streams.',
        status: 'completed',
      },
      {
        title: 'From senior engineer to manager',
        description: 'Took responsibility for the AI engineering team and its roadmap.',
        status: 'completed',
      },
    ],
  },
  {
    category: 'Next 12 months',
    horizon: 'Now',
    goals: [
      {
        title: 'AI evaluation',
        description: 'Turn user feedback and traces into tests that every AI release must pass.',
        status: 'in-progress',
      },
      {
        title: 'Automated testing',
        description: 'Combine unit, integration and end-to-end tests in a single strategy.',
        status: 'in-progress',
      },
      {
        title: 'Coaching engineers',
        description: 'Give each engineer a project to own, with regular feedback and room to decide.',
        status: 'in-progress',
      },
    ],
  },
  {
    category: 'Medium term',
    horizon: '1–2 years',
    goals: [
      {
        title: 'Wider technical direction',
        description: 'Set the direction across data platforms, machine learning and AI products.',
        status: 'planned',
      },
      {
        title: 'One path for every model',
        description: 'Share the same steps for training, release, monitoring and rollback.',
        status: 'planned',
      },
      {
        title: 'Cloud resilience',
        description: 'Design systems that keep working when a service or region fails.',
        status: 'planned',
      },
    ],
  },
  {
    category: 'Long term',
    horizon: '3+ years',
    goals: [
      {
        title: 'Lead AI and data engineering',
        description: 'Take responsibility for the strategy, architecture and people behind a company’s platforms.',
        status: 'planned',
      },
      {
        title: 'Open-source contribution',
        description: 'Become a regular contributor to major open-source projects.',
        status: 'planned',
      },
      {
        title: 'Knowledge sharing',
        description: 'Speak at conferences and publish technical articles.',
        status: 'planned',
      },
    ],
  },
]
