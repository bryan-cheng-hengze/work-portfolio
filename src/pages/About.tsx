import { ArrowRight } from 'lucide-react'
import { PageLink } from '@/components/PageLink'
import { Portrait } from '@/components/Portrait'
import { ResumeLink, SocialLinks } from '@/components/ProfileLinks'
import { profile } from '@/data/profile'
import { reveal, step } from '@/lib/motion'

const expertise = [
  ['Applied AI', 'AI agents that retrieve knowledge, machine learning for payment operations and automated incident response.'],
  ['Data engineering', 'Live Kafka streams, data lakehouses and databases that distribute records across servers.'],
  ['Analytics', 'SQL and Python pipelines, automated reporting and dashboards for people who work with payment data.'],
  ['DevSecOps', 'Role-based access, secure deployment pipelines and updates to legacy infrastructure.'],
  ['Automation', 'Scripts, robotic process automation and self-service tools that handle repetitive work.'],
  ['Web development', 'Full-stack applications with an emphasis on accessible interfaces and maintainable code.'],
]

export function AboutPage() {
  return (
    <div className="wrap page about">
      <div className="about-intro">
        <div>
          <h1 className="unmask">{profile.name}</h1>
          <div className="enter" style={step(2)}>
            <p className="lead">{profile.role}</p>
            <p>I joined Fiuu in 2021 to build dashboards for payment teams. Today I lead the AI engineering team. We help engineers spot incidents as they happen and automate parts of the response.</p>
            <div className="actions">
              <PageLink className="button button-accent" to="/projects">View projects <ArrowRight aria-hidden="true" /></PageLink>
              <ResumeLink className="button button-quiet" />
              <SocialLinks />
            </div>
          </div>
        </div>
        <div className="enter" style={step(1)}><Portrait /></div>
      </div>

      <section className="section expertise" aria-labelledby="expertise-title">
        <div className="section-intro" {...reveal()}>
          <h2 id="expertise-title">What I work on</h2>
          <p>My experience spans 30+ languages and tools and 50+ frameworks and platforms. Explore a selection below.</p>
          <div className="actions">
            <PageLink to="/skills" className="text-link">Skills <ArrowRight aria-hidden="true" /></PageLink>
            <PageLink to="/tools" className="text-link">Tools <ArrowRight aria-hidden="true" /></PageLink>
          </div>
        </div>
        <dl>
          {expertise.map(([name, detail], index) => (
            <div key={name} {...reveal(index % 2)}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section practice" aria-labelledby="practice-title">
        <h2 id="practice-title" {...reveal()}>How I work</h2>
        <div {...reveal(1)}>
          <p className="story-lead">A finance team needs to audit a report. An engineer on call needs to know which service failed. I start with the people doing the work and use their needs to judge the result.</p>
          <p>I work across teams and keep the code easy to change as we learn. Outside work, I contribute to open source and mentor other engineers.</p>
          <PageLink to="/journey" className="text-link">View experience <ArrowRight aria-hidden="true" /></PageLink>
        </div>
      </section>
    </div>
  )
}
