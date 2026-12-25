import { ArrowRight } from 'lucide-react'
import { Directory } from '@/components/Directory'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'
import { skillCategories } from '@/data/skills'

export function SkillsPage() {
  return (
    <div className="wrap page">
      <PageIntro title="Skills">
        <p>What I do across data, machine learning, AI and reliability. The six disciplines each link to a project.</p>
      </PageIntro>
      <Directory kind="skill" groups={skillCategories} />
      <div className="actions page-links">
        <PageLink className="text-link" to="/tools">Tools I use <ArrowRight aria-hidden="true" /></PageLink>
        <PageLink className="text-link" to="/journey">Experience <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
