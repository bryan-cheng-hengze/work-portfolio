export interface Skill {
  name: string
  level: number
  url?: string
}

export const skillCategories = [
  {
    category: 'Backend development',
    description: 'Services, APIs and data pipelines.',
    items: [
      { name: 'Python', level: 97, url: 'https://www.python.org/' },
      { name: 'PHP', level: 92, url: 'https://www.php.net/' },
      { name: 'SQL', level: 84, url: 'https://www.mysql.com/' },
      { name: 'R', level: 82, url: 'https://www.r-project.org/' },
      { name: 'Java', level: 75, url: 'https://www.java.com/' },
      { name: 'NoSQL', level: 75 },
      { name: 'KSQL', level: 64, url: 'https://ksqldb.io/' },
      { name: 'Haskell', level: 60, url: 'https://www.haskell.org/' },
      { name: 'C', level: 55, url: 'https://www.c-language.org/' },
    ],
  },
  {
    category: 'Database & cloud',
    description: 'Storage, infrastructure and deployment.',
    items: [
      { name: 'Git', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'Docker', level: 70 },
      { name: 'Azure', level: 70 },
      { name: 'AWS', level: 68 },
      { name: 'Kafka', level: 60 },
      { name: 'MongoDB', level: 60 },
      { name: 'Cloudflare', level: 55 },
    ],
  },
  {
    category: 'Frontend development',
    description: 'Responsive, accessible web interfaces.',
    items: [
      { name: 'HTML / CSS', level: 95 },
      { name: 'JavaScript', level: 88, url: 'https://www.javascript.com/' },
      { name: 'Tailwind CSS', level: 78 },
      { name: 'TypeScript', level: 75, url: 'https://www.typescriptlang.org/' },
      { name: 'Bootstrap', level: 75 },
      { name: 'React', level: 60 },
      { name: 'Vue.js', level: 60 },
    ],
  },
]
