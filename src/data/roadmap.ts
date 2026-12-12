export type GoalStatus = 'in-progress' | 'planned' | 'completed'

interface Horizon {
  category: string
  horizon: string
  goals: { title: string, description: string, status: GoalStatus }[]
}

export const roadmap: Horizon[] = [
  {
    category: 'Short-term goals',
    horizon: '6–12 months',
    goals: [
      {
        title: 'Advanced React patterns',
        description: 'Build reusable interfaces with compound components, render props and hooks.',
        status: 'in-progress',
      },
      {
        title: 'Full-stack TypeScript',
        description: 'Use TypeScript on both sides of an application, from the interface to the API.',
        status: 'planned',
      },
      {
        title: 'Cloud architecture',
        description: 'Explore serverless architecture on AWS and Azure.',
        status: 'planned',
      },
      {
        title: 'Testing excellence',
        description: 'Combine unit, integration and end-to-end tests in a single testing strategy.',
        status: 'in-progress',
      },
    ],
  },
  {
    category: 'Medium-term goals',
    horizon: '1–2 years',
    goals: [
      {
        title: 'System design mastery',
        description: 'Design distributed systems and weigh the costs and benefits of microservices.',
        status: 'planned',
      },
      {
        title: 'DevOps & CI/CD',
        description: 'Automate deployments and manage containers across services.',
        status: 'planned',
      },
      {
        title: 'Machine learning integration',
        description: 'Integrate models into web applications and learn to operate them in production.',
        status: 'planned',
      },
      {
        title: 'Technical leadership',
        description: 'Improve how I mentor engineers, review code and guide technical decisions.',
        status: 'planned',
      },
    ],
  },
  {
    category: 'Long-term vision',
    horizon: '4+ years',
    goals: [
      {
        title: 'Principal engineer role',
        description: 'Take responsibility for system architecture as a principal engineer.',
        status: 'planned',
      },
      {
        title: 'Open-source contribution',
        description: 'Become a regular contributor to major open-source projects.',
        status: 'planned',
      },
      {
        title: 'Technical innovation',
        description: 'Find practical uses for emerging technology in software development.',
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
