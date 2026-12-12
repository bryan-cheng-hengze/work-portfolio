import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectLink } from '@/components/ProjectCover'
import { Artwork } from '@/components/Artwork'
import { Walkthrough } from '@/components/Walkthrough'
import { projects, publicProjects } from '@/data/projects'

export function ProjectsPage() {
  return (
    <div className="wrap page projects">
      <div className="page-intro">
        <h1>Projects</h1>
        <p>I build systems for payment teams, from live fraud monitoring to monthly reporting.</p>
        <Link className="text-link" to="#websites">Public websites <ArrowDown aria-hidden="true" /></Link>
      </div>
      <section aria-label="Payment systems" className="project-index">
        {projects.map((project, index) => <ProjectLink key={project.slug} project={project} eager={index < 2} />)}
      </section>
      <Walkthrough />
      <section id="websites" className="websites" tabIndex={-1} aria-labelledby="websites-title">
        <h2 id="websites-title">Public websites</h2>
        <ul>
          {publicProjects.map(project => (
            <li key={project.url}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <Artwork src={project.image} width="82" height="82" alt="" loading="lazy" />
                <h3>{project.name}</h3>
                <span>{project.category}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="actions">
        <Link className="text-link" to="/tools">Tools I use <ArrowRight aria-hidden="true" /></Link>
        <Link className="text-link" to="/journey">Experience <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
