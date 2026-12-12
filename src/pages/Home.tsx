import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Portrait } from '@/components/Portrait'
import { ResumeLink, SocialLinks } from '@/components/ProfileLinks'
import { ProjectLink } from '@/components/ProjectCover'
import { HomeJourney } from '@/components/HomeJourney'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export default function HomePage() {
  return (
    <>
      <section className="wrap introduction" aria-labelledby="name">
        <div className="identity">
          <h1 id="name">{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
        <Portrait />
        <div className="intro-copy">
          <p>I lead a team building AI tools to help engineers resolve payment incidents. I’m open to engineering roles and select freelance projects.</p>
          <div className="actions">
            <Link className="text-link explore" to="#work">Explore work <ArrowDown aria-hidden="true" /></Link>
            <ResumeLink />
            <SocialLinks />
          </div>
        </div>
      </section>

      <section className="wrap home-work" id="work" tabIndex={-1} aria-labelledby="selected-title">
        <div className="section-head">
          <h2 id="selected-title">Selected work</h2>
          <div className="work-links">
            <Link to="/projects#websites" className="text-link">Public websites <ArrowRight aria-hidden="true" /></Link>
            <Link to="/projects" className="text-link">All projects <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="project-list">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectLink key={project.slug} project={project} compact eager={index === 0} />
          ))}
        </div>
      </section>

      <HomeJourney />

      <section className="wrap split home-about">
        <h2>About me</h2>
        <div>
          <p>I joined Fiuu in 2021 as a data analyst intern. I built payment dashboards, moved into DevSecOps, then helped start the AI operations team.</p>
          <div className="actions">
            <Link to="/about" className="text-link">More about me <ArrowRight aria-hidden="true" /></Link>
            <Link to="/skills" className="text-link">Skills <ArrowRight aria-hidden="true" /></Link>
            <Link to="/tools" className="text-link">Tools <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
