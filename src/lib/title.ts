import { navigation } from '@/data/navbar'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export function pageTitle(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/+$/, '')
  if (!path) return profile.name + ' | AIOps, data and AI engineering'
  const page = navigation.find(link => link.to === path)
  const work = projects.find(project => '/projects/' + project.slug === path)
  const title = work?.title ?? page?.label ?? 'Page not found'
  return title + ' | ' + profile.name
}
