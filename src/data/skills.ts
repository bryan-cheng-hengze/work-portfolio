import { disciplines } from './disciplines'

interface SkillGroup {
  category: string
  description: string
  /** Slug of the project that shows this work. */
  project?: string
  items: { name: string, description: string }[]
}

export const skillCategories: SkillGroup[] = [
  ...disciplines.map(({ name, scope, project, skills }) => ({ category: name, description: scope, project, items: skills })),
  {
    category: 'Leadership',
    description: 'Direction, delivery and the growth of the people who build it all.',
    items: [
      { name: 'Team building', description: 'Helped the AIOps team grow from 2 to 10 people.' },
      { name: 'Roadmap and priorities', description: 'One plan for AI work, with capacity, progress and spending in view.' },
      { name: 'Technical review', description: 'Architecture and code review across data, machine learning and web.' },
      { name: 'Stakeholder partnership', description: 'Direct work with finance, risk, operations and commercial teams.' },
    ],
  },
  {
    category: 'Languages and frameworks',
    description: 'What I write the systems in.',
    items: [
      { name: 'Python', description: 'Services, data pipelines, machine learning and agents.' },
      { name: 'SQL', description: 'Analytics, data modeling and query tuning.' },
      { name: 'PHP', description: 'Internal platforms and business intelligence.' },
      { name: 'JavaScript', description: 'Interactive dashboards and web applications.' },
      { name: 'TypeScript', description: 'Typed web applications, including this site.' },
      { name: 'R', description: 'Statistics and Shiny dashboards.' },
      { name: 'React', description: 'Component interfaces, including this site.' },
      { name: 'Vue.js', description: 'Web application interfaces.' },
      { name: 'Django', description: 'Python web applications and APIs.' },
      { name: 'Laravel', description: 'PHP web applications.' },
      { name: 'HTML / CSS', description: 'Responsive, accessible layouts and motion.' },
      { name: 'Tailwind CSS', description: 'Consistent styling across an application.' },
      { name: 'Bootstrap', description: 'Interfaces for internal tools.' },
      { name: 'Java', description: 'Object-oriented and Android development.' },
      { name: 'C', description: 'Systems programming.' },
      { name: 'Haskell', description: 'Functional programming.' },
    ],
  },
]
