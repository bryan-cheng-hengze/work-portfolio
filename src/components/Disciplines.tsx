import { ArrowUpRight } from 'lucide-react'
import { disciplines } from '@/data/disciplines'
import { projects } from '@/data/projects'
import { reveal } from '@/lib/motion'
import { PageLink } from './PageLink'
import { ProjectArt } from './ProjectArt'

/** The range of the role. Each field leads to the project that shows it best. */
export function Disciplines() {
  return (
    <section id="range" className="wrap section range" aria-labelledby="range-title">
      <div className="section-head" {...reveal()}>
        <h2 id="range-title">One role, six disciplines</h2>
        <p>AIOps touches every layer between a payment event and a business decision. I work in all of them, and lead the people who build them.</p>
      </div>
      <ul>
        {disciplines.map(({ name, scope, project: slug }, index) => {
          const project = projects.find(item => item.slug === slug)!
          return (
            <li key={name} className="field" data-project={slug} {...reveal(index % 2)}>
              <div className="field-art"><ProjectArt slug={slug} /></div>
              <h3>{name}</h3>
              <p>{scope}</p>
              <PageLink id={'field-' + slug} className="field-link" to={'/projects/' + slug}>
                {project.title}<ArrowUpRight aria-hidden="true" />
              </PageLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
