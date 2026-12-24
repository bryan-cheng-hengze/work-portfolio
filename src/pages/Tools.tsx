import { ArrowRight } from 'lucide-react'
import { Directory } from '@/components/Directory'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'
import { toolCategories } from '@/data/tools'

export function ToolsPage() {
  return (
    <div className="wrap page">
      <PageIntro title="Tools">
        <p>A selection of the tools I use to write code, run data pipelines and collaborate.</p>
      </PageIntro>
      <Directory kind="tool" groups={toolCategories} renderDetails={tool => (
        <>
          <p>{tool.description}</p>
          {tool.level && <span className="proficiency">{tool.level}</span>}
        </>
      )} />
      <div className="actions page-links">
        <PageLink className="text-link" to="/skills">Technical skills <ArrowRight aria-hidden="true" /></PageLink>
        <PageLink className="text-link" to="/projects">All projects <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
