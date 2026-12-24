import {
  Activity, Bot, BrainCircuit, Clock, Cloud, Coffee, Cog, Database, DatabaseZap, MessagesSquare,
  PenTool, Sparkles, SquareTerminal, Waves, Waypoints, Workflow, Wrench, type LucideIcon,
} from 'lucide-react'
import { brandIcons } from '@/data/brand-icons'

// Generic marks for names without a published or suitably simple brand icon.
const symbols: Record<string, LucideIcon> = {
  SQL: Database,
  MySQL: Database,
  NoSQL: Database,
  KSQL: DatabaseZap,
  Java: Coffee,
  Azure: Cloud,
  AWS: Cloud,
  'Microsoft Azure': Cloud,
  'AWS Console': Cloud,
  'Microsoft Copilot Studio': Bot,
  'AI Models / Agents': BrainCircuit,
  OpenAI: Sparkles,
  Codex: SquareTerminal,
  Langfuse: Activity,
  Confluent: Waypoints,
  'Apache Flink': Waves,
  'Automation Anywhere': Workflow,
  Cron: Clock,
  'Gearman Worker': Cog,
  Excalidraw: PenTool,
  'Slack / Telegram / Teams': MessagesSquare,
}

export function BrandIcon({ name }: { name: string }) {
  const path = brandIcons[name]
  if (path) return <svg className="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
  const Symbol = symbols[name] ?? Wrench
  return <Symbol className="brand-icon" strokeWidth={1.6} aria-hidden="true" />
}
