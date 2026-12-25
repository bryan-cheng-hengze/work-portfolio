import { ArrowRight } from 'lucide-react'
import { Growth } from '@/components/Growth'
import { Hero } from '@/components/Hero'
import { PageLink } from '@/components/PageLink'
import { ProjectReel } from '@/components/ProjectReel'
import { Statement } from '@/components/Statement'
import { projects } from '@/data/projects'
import { reveal } from '@/lib/motion'

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="cover-sheet">
        <section className="wrap section" id="work" tabIndex={-1} aria-labelledby="selected-title">
          <div className="section-head" {...reveal()}>
            <h2 id="selected-title">Selected work</h2>
            <div className="section-links">
              <PageLink to="/projects#websites" className="text-link">Public websites <ArrowRight aria-hidden="true" /></PageLink>
              <PageLink to="/projects" className="text-link">All projects <ArrowRight aria-hidden="true" /></PageLink>
            </div>
          </div>
          <ProjectReel projects={projects.slice(0, 3)} />
        </section>

        <section className="wrap section home-about" aria-labelledby="about-title">
          <h2 id="about-title" {...reveal()}>About me</h2>
          <Statement>I joined Fiuu in 2021 as a data analyst intern. I built payment dashboards, moved into DevSecOps, then helped start the AI operations team.</Statement>
          <div className="actions" {...reveal()}>
            <PageLink to="/about" className="button">More about me <ArrowRight aria-hidden="true" /></PageLink>
            <PageLink to="/skills" className="text-link">Skills <ArrowRight aria-hidden="true" /></PageLink>
            <PageLink to="/tools" className="text-link">Tools <ArrowRight aria-hidden="true" /></PageLink>
          </div>
        </section>

        <Growth />
      </div>
    </>
  )
}
