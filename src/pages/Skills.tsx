import type { CSSProperties } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Directory } from '@/components/Directory'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'
import { skillCategories, type Skill } from '@/data/skills'

function proficiency(level: number) {
  if (level >= 85) return 'Expert'
  if (level >= 70) return 'Proficient'
  if (level >= 55) return 'Intermediate'
  return 'Familiar'
}

export function SkillsPage() {
  return (
    <div className="wrap page">
      <PageIntro title="Skills">
        <p>My self-assessment of selected languages, frameworks and platforms.</p>
        <details className="rating-key">
          <summary className="text-link">Rating scale <ChevronDown aria-hidden="true" /></summary>
          <dl>
            <div><dt>Expert</dt><dd>85% and above</dd></div>
            <div><dt>Proficient</dt><dd>70–84%</dd></div>
            <div><dt>Intermediate</dt><dd>55–69%</dd></div>
            <div><dt>Familiar</dt><dd>Below 55%</dd></div>
          </dl>
        </details>
      </PageIntro>
      <Directory<Skill> kind="skill" groups={skillCategories} renderDetails={({ level }) => (
        <>
          <span className="proficiency">{proficiency(level)}</span>
          <span className="score">{level}%</span>
          <span className="meter" aria-hidden="true" style={{ '--level': level / 100 } as CSSProperties} />
        </>
      )} />
      <div className="actions page-links">
        <PageLink className="text-link" to="/tools">Tools I use <ArrowRight aria-hidden="true" /></PageLink>
        <PageLink className="text-link" to="/roadmap">Learning roadmap <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
