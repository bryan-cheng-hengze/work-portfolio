import { ArrowRight } from 'lucide-react'
import { PageLink } from '@/components/PageLink'
import { Portrait } from '@/components/Portrait'
import { ResumeLink, SocialLinks } from '@/components/ProfileLinks'
import { profile } from '@/data/profile'
import { reveal, step } from '@/lib/motion'

const principles = [
  ['Start with the person', 'A finance team needs to audit a report. An engineer on call needs to know what failed. Their needs decide what a good result is.'],
  ['Measure the change', 'I time the slow part before and after. If the numbers don’t improve, the change doesn’t stay.'],
  ['Plan for the bad day', 'Monitoring, access rules and a way to recover belong in the first design, not in the review after an incident.'],
  ['Give people ownership', 'Engineers grow when they own a whole problem. I guide the direction, review the work and leave room to decide.'],
]

export function AboutPage() {
  return (
    <div className="wrap page about">
      <div className="about-intro">
        <div>
          <h1 className="unmask">{profile.name}</h1>
          <div className="enter" style={step(2)}>
            <p className="lead">{profile.role}</p>
            <p>I joined Fiuu in 2021 as a data analyst intern and learned the payments business through its data. Since then I have built dashboards, live data pipelines, fraud models and AI assistants there.</p>
            <p>Today I lead the AI engineering team, and I still design, build and review with them.</p>
            <div className="actions">
              <PageLink className="button button-accent" to="/projects">View projects <ArrowRight aria-hidden="true" /></PageLink>
              <ResumeLink className="button button-quiet" />
              <SocialLinks />
            </div>
          </div>
        </div>
        <div className="enter" style={step(1)}><Portrait /></div>
      </div>

      <section className="section expertise" aria-labelledby="principles-title">
        <div className="section-intro" {...reveal()}>
          <h2 id="principles-title">How I work</h2>
          <p>My work spans data engineering, analytics, machine learning, AI, automation and reliability. The same four habits hold in all of them.</p>
          <div className="actions">
            <PageLink to="/skills" className="text-link">Skills <ArrowRight aria-hidden="true" /></PageLink>
            <PageLink to="/tools" className="text-link">Tools <ArrowRight aria-hidden="true" /></PageLink>
          </div>
        </div>
        <dl>
          {principles.map(([name, detail], index) => (
            <div key={name} {...reveal(index % 2)}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section practice" aria-labelledby="next-title">
        <h2 id="next-title" {...reveal()}>Where I’m heading</h2>
        <div {...reveal(1)}>
          <p className="story-lead">I want to set the technical direction for data, machine learning and AI together, and build the team that delivers it.</p>
          <p>My next step is a wider engineering leadership role. I want to take projects from design to production, measure what they change, and coach the engineers who own them.</p>
          <div className="actions">
            <PageLink to="/roadmap" className="text-link">Roadmap <ArrowRight aria-hidden="true" /></PageLink>
            <PageLink to="/journey" className="text-link">Experience <ArrowRight aria-hidden="true" /></PageLink>
          </div>
        </div>
      </section>
    </div>
  )
}
