import {
  Activity, Bot, BrainCircuit, ChartColumn, Clock, Cloud, Coffee, Cog, Database, DatabaseZap,
  Layers, ScanSearch, Sparkles, SquareTerminal, Waves, Workflow, type LucideIcon,
} from 'lucide-react'
import { brandIcons } from '@/data/brand-icons'

// Generic marks for names without a published or suitably simple brand icon.
const symbols: Record<string, LucideIcon> = {
  SQL: Database,
  KSQL: DatabaseZap,
  Java: Coffee,
  AWS: Cloud,
  'Microsoft Azure': Cloud,
  'Azure AI': BrainCircuit,
  'Copilot Studio': Bot,
  OpenAI: Sparkles,
  Codex: SquareTerminal,
  Langfuse: Activity,
  'Apache Flink': Waves,
  'Apache Iceberg': Layers,
  'Amazon Athena': ScanSearch,
  Tableau: ChartColumn,
  'Automation Anywhere': Workflow,
  Cron: Clock,
  Gearman: Cog,
}

/** Shows nothing for a skill that is not a product. */
export function BrandIcon({ name }: { name: string }) {
  const path = brandIcons[name]
  if (path) return <svg className="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
  const Symbol = symbols[name]
  return Symbol ? <Symbol className="brand-icon" strokeWidth={1.6} aria-hidden="true" /> : null
}
