export const primaryLinks = [
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/journey' },
  { label: 'About', to: '/about' },
]

export const moreLinks = [
  { label: 'Skills', to: '/skills' },
  { label: 'Tools', to: '/tools' },
  { label: 'Roadmap', to: '/roadmap' },
]

export const mainLinks = [
  { label: 'Home', to: '/' },
  ...primaryLinks,
]

export const navigation = [...mainLinks, ...moreLinks]
