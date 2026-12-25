import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Artwork } from '@/components/Artwork'
import { PageIntro } from '@/components/PageIntro'
import { PageLink, SectionLink } from '@/components/PageLink'
import { ProjectCard } from '@/components/ProjectCard'
import { Walkthrough } from '@/components/Walkthrough'
import { projects, publicProjects } from '@/data/projects'
import { reveal } from '@/lib/motion'

export function ProjectsPage() {
  return (
    <div className="wrap page">
      <PageIntro title="Projects">
        <p>The systems I build for payments, from live data and fraud detection to AI assistants and business intelligence.</p>
        <SectionLink className="text-link" to="#websites">Public websites <ArrowDown aria-hidden="true" /></SectionLink>
      </PageIntro>
      <section aria-label="Work at Fiuu" className="cards cards-index">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} heading="h2" wide={!index} order={index && (index + 1) % 2} />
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
