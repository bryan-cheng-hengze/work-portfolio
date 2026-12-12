import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Portrait } from '@/components/Portrait'
import { ResumeLink, SocialLinks } from '@/components/ProfileLinks'
import { profile } from '@/data/profile'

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
        <Portrait />
        <div>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.role}</p>
          <p>I joined Fiuu in 2021 to build dashboards for payment teams. Today I lead the AI engineering team. We help engineers spot incidents as they happen and automate parts of the response.</p>
          <div className="actions">
            <ResumeLink />
            <Link className="text-link" to="/projects">View projects <ArrowRight aria-hidden="true" /></Link>
            <SocialLinks />
          </div>
        </div>
      </div>
      <section className="split expertise">
        <div>
          <h2>What I work on</h2>
          <p>My experience spans 30+ languages and tools and 50+ frameworks and platforms. Explore a selection below.</p>
          <div className="actions">
            <Link to="/skills" className="text-link">Skills <ArrowRight aria-hidden="true" /></Link>
            <Link to="/tools" className="text-link">Tools <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <dl>
          {expertise.map(([name, detail]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="split practice">
        <h2>How I work</h2>
        <div>
          <p>A finance team needs to audit a report. An engineer on call needs to know which service failed. I start with the people doing the work and use their needs to judge the result.</p>
          <p>I work across teams and keep the code easy to change as we learn. Outside work, I contribute to open source and mentor other engineers.</p>
          <Link to="/journey" className="text-link">View experience <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  )
}
