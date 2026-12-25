import { useRef } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Search, X } from 'lucide-react'
import { projects } from '@/data/projects'
import { useFilters } from '@/hooks/useFilters'
import { reveal } from '@/lib/motion'
import { BrandIcon } from './BrandIcon'
import { PageLink } from './PageLink'

interface Entry {
  name: string
  url?: string
  description: string
}

interface DirectoryProps {
  kind: 'tool' | 'skill'
  /** `project` is the slug of a project that shows the whole category. */
  groups: { category: string, description?: string, project?: string, items: Entry[] }[]
}

function EntryName({ item }: { item: Entry }) {
  if (!item.url) return <span className="entry-name">{item.name}</span>

  return (
    <a className="entry-name" href={item.url} target="_blank" rel="noopener noreferrer">
      {item.name} <ArrowUpRight aria-hidden="true" />
    </a>
  )
}

function GroupProject({ slug }: { slug?: string }) {
  const project = projects.find(item => item.slug === slug)
  if (!project) return null
  return (
    <PageLink className="text-link" to={'/projects/' + project.slug}>
      {project.title} <ArrowRight aria-hidden="true" />
    </PageLink>
  )
}

export function Directory({ kind, groups }: DirectoryProps) {
  const { params, updateFilters } = useFilters()
  const query = params.get('q') ?? ''
  const category = groups.find(group => group.category === params.get('category'))?.category ?? ''
  const search = useRef<HTMLInputElement>(null)
  const term = query.trim().toLowerCase().replace(/\s+/g, ' ')
  const eligible = groups.filter(group => !category || group.category === category)
  const exact = eligible.flatMap(group => group.items).find(item => item.name.toLowerCase() === term)
  // Only prefer R or C as a language if the selected category contains it.
  const exactLanguage = kind === 'skill' && term.length === 1 && exact
  const matches = eligible
    .map(group => {
      if (!term || (term.length > 1 && group.category.toLowerCase().includes(term))) return group
      const items = group.items.filter(item => {
        const name = item.name.toLowerCase()
        if (exactLanguage) return name === term
        return name.includes(term) || item.description.toLowerCase().includes(term)
      })
      return { ...group, items }
    })
    .filter(group => group.items.length)
  const count = matches.reduce((sum, group) => sum + group.items.length, 0)
  // Link SQL to its own projects even when MySQL and KSQL also match the query.
  const technology = exact?.name ?? (count === 1 ? matches[0].items[0].name : undefined)
  const related = technology ? projects.filter(project => project.technologies.includes(technology)) : []

  function clearSearch() {
    updateFilters({ q: '' })
    search.current?.focus()
  }

  function resetFilters() {
    updateFilters({ q: '', category: '' })
    search.current?.focus()
  }

  return (
    <>
      <div className="directory-controls" role="search" aria-label={'Find ' + kind + 's'}>
        <div className="search">
          <Search aria-hidden="true" />
          <input type="search" dir="auto" placeholder={'Search ' + kind + 's'} aria-label={'Search ' + kind + 's or categories'}
            ref={search} value={query} onChange={event => updateFilters({ q: event.target.value })}
            onKeyDown={event => {
              if (event.key === 'Escape' && query && !event.nativeEvent.isComposing) {
                event.preventDefault()
                clearSearch()
              }
            }} />
          {query && (
            <button type="button" className="icon-link" aria-label="Clear search" onClick={clearSearch}>
              <X aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="category-select">
          <span aria-hidden="true">{category || 'All categories'}</span>
          <select aria-label="Filter by category" value={category}
            onChange={event => updateFilters({ category: event.target.value })}>
            <option value="">All categories</option>
            {groups.map(group => <option key={group.category}>{group.category}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
        {category && count > 0 && <button className="text-link" onClick={resetFilters}>Reset filters <X aria-hidden="true" /></button>}
        <span className="count" role="status">{count} {kind}{count === 1 ? '' : 's'}</span>
      </div>

      {matches.map(group => (
        <section className="directory-group" key={group.category} {...reveal()}>
          <div className="group-intro">
            <h2>{group.category}</h2>
            {group.description && <p>{group.description}</p>}
            <GroupProject slug={group.project} />
          </div>
          <ul className={kind + '-list'}>
            {group.items.map(item => (
              <li className={kind} key={item.name}>
                <BrandIcon name={item.name} />
                <EntryName item={item} />
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {related.length > 0 && (
        <section className="directory-group related-work">
          <h2>Projects using {technology}</h2>
          <ul>
            {related.map(project => (
              <li key={project.slug}>
                <PageLink className="text-link" to={'/projects/' + project.slug}>
                  {project.title} <ArrowRight aria-hidden="true" />
                </PageLink>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!count && (
        <div className="empty-search">
          <h2>No matching {kind}s</h2>
          <p>{category ? 'Try another search or choose All categories.' : 'Try a shorter name or search by category.'}</p>
          <button className="button" onClick={resetFilters}>
            Reset filters <X aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  )
}
