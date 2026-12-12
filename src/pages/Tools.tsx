import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Directory } from '@/components/Directory'
import { toolCategories } from '@/data/tools'

export function ToolsPage() {
  return (
    <div className="wrap page tools">
      <div className="page-intro">
        <h1>Tools</h1>
        <p>A selection of the tools I use to write code, run data pipelines and collaborate.</p>
      </div>
      <Directory kind="tool" groups={toolCategories} renderDetails={tool => (
        <>
          <p>{tool.description}</p>
          {tool.level && <span className="proficiency">{tool.level}</span>}
        </>
      )} />
      <div className="actions">
        <Link className="text-link" to="/skills">Technical skills <ArrowRight aria-hidden="true" /></Link>
        <Link className="text-link" to="/projects">All projects <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
