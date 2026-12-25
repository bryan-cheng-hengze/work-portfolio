import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Artwork } from '@/components/Artwork'
import { CategorySelect } from '@/components/CategorySelect'
import { PageIntro } from '@/components/PageIntro'
import { PageLink, SectionLink } from '@/components/PageLink'
import { ProjectCard } from '@/components/ProjectCard'
import { Walkthrough } from '@/components/Walkthrough'
import { disciplines } from '@/data/disciplines'
import { projects, publicProjects } from '@/data/projects'
import { useFilters } from '@/hooks/useFilters'
import { reveal } from '@/lib/motion'

const fields = disciplines.map(field => field.name)

export function ProjectsPage() {
  const { params, updateFilters } = useFilters()
  const discipline = fields.find(name => name === params.get('discipline')) ?? ''
  const visible = projects.filter(project => !discipline || project.disciplines.includes(discipline))
  // Lead with a wide card only when the rest can form complete pairs.
  const lead = visible.length % 2

  return (
    <div className="wrap page">
      <PageIntro title="Projects">
        <p>I build systems that help teams keep payments running, investigate risk and decide where to invest in AI.</p>
      </PageIntro>
      <div className="project-controls">
        <CategorySelect label="Filter by discipline" all="All disciplines" value={discipline}
          options={fields} onChange={discipline => updateFilters({ discipline })} />
        <span className="count" role="status">{discipline && visible.length + ' of '}{projects.length} projects</span>
        <SectionLink className="text-link" to="#websites">Public websites <ArrowDown aria-hidden="true" /></SectionLink>
      </div>
      <section aria-label="Work at Fiuu" className="cards cards-index">
        {visible.map((project, index) => (
          <ProjectCard key={project.slug} project={project} heading="h2"
            wide={index < lead} order={Math.max(0, index - lead) % 2} />
        ))}
      </section>
      <Walkthrough />
      <section id="websites" className="section websites" tabIndex={-1} aria-labelledby="websites-title">
        <h2 id="websites-title" {...reveal()}>Public websites</h2>
        <ul>
          {publicProjects.map((project, index) => (
            <li key={project.url} {...reveal(index)}>
              <a className="website" href={project.url} target="_blank" rel="noopener noreferrer">
                <Artwork src={project.image} width="82" height="82" alt="" loading="lazy" />
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="actions page-links">
        <PageLink className="text-link" to="/tools">Tools I use <ArrowRight aria-hidden="true" /></PageLink>
        <PageLink className="text-link" to="/journey">Experience <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
