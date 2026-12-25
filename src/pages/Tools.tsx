import { ArrowRight } from 'lucide-react'
import { Directory } from '@/components/Directory'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'
import { toolCategories } from '@/data/tools'

export function ToolsPage() {
  return (
    <div className="wrap page">
      <PageIntro title="Tools">
        <p>The platforms I build on, from language models and data streams to cloud services.</p>
      </PageIntro>
      <Directory kind="tool" groups={toolCategories} />
      <div className="actions page-links">
        <PageLink className="text-link" to="/skills">Skills <ArrowRight aria-hidden="true" /></PageLink>
        <PageLink className="text-link" to="/projects">All projects <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
