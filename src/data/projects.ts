import auroraLegacy from '@/assets/cinema/aurora-legacy.png'
import kyraTechnologies from '@/assets/cinema/kyra-technologies.png'

export interface Project {
  slug: string
  title: string
  status: 'In production' | 'Confidential'
  /** Names from disciplines.ts. */
  disciplines: string[]
  /** One verified result. The homepage, the index and the article all use it. */
  result: string
  problem: string
  contribution: string
  work: string[]
  /** The system in four steps, without private detail. */
  flow: { name: string, detail: string }[]
  /** The panels show the first four. */
  technologies: string[]
}

export const projects: Project[] = [
  {
    slug: 'aiops',
    title: 'Enterprise AIOps Platform',
    status: 'In production',
    disciplines: ['Platform and reliability', 'AI engineering'],
    result: 'On-call engineers act on real payment issues instead of noise.',
    problem: 'Payment services never stop sending signals. An alert that is often wrong gets ignored, and one without context takes longer to fix.',
    contribution: 'I helped form Fiuu’s AI operations team. I build the platform that detects unusual activity across payment services and guides the response.',
    work: [
      'Compared live signals with their normal pattern to filter out false alarms.',
      'Combined monitoring for new and legacy systems.',
      'Deployed AI agents that gather the context an engineer needs.',
      'Made alerts stay open until both the payments and the affected service recover.',
      'Added regular uptime reports for operations reviews and audits.',
    ],
    flow: [
      { name: 'Watch', detail: 'Signals arrive from applications, workers and the network edge.' },
      { name: 'Detect', detail: 'Live behavior is compared with the normal pattern.' },
      { name: 'Explain', detail: 'AI agents collect the context behind the alert.' },
      { name: 'Recover', detail: 'The alert closes once recovery is confirmed.' },
    ],
    technologies: ['Python', 'LangChain', 'Azure AI', 'Kafka', 'Docker', 'Cloudflare'],
  },
  {
    slug: 'ai-assistants',
    title: 'AI Assistants & Agents',
    status: 'In production',
    disciplines: ['AI engineering', 'Analytics and visualization'],
    result: 'Teams ask questions in plain language and get answers from their own data.',
    problem: 'Useful answers sit in documents, databases and dashboards. An assistant has to reach all of them without showing anyone more than they are allowed to see.',
    contribution: 'I set up an analytics assistant as its own service, connected it to our knowledge assistant and built the controls around them.',
    work: [
      'Sent each request to a suitable model, based on how complex it is.',
      'Applied role-based access where the data is read, not only on the screen.',
      'Helped introduce the Model Context Protocol, so approved AI tools connect in one standard way.',
      'Linked user feedback to the exact response and trace, which makes quality problems easier to fix.',
      'Gave leads a clear view of AI adoption, usage and spending.',
      'Helped improve an assistant that answers customers’ payment questions.',
    ],
    flow: [
      { name: 'Ask', detail: 'A person asks a question in plain language.' },
      { name: 'Route', detail: 'The request goes to the right model, tool or agent.' },
      { name: 'Check', detail: 'Only data within that person’s access is read.' },
      { name: 'Answer', detail: 'The answer keeps its trace, ready for feedback.' },
    ],
    technologies: ['Python', 'LangChain', 'MCP', 'Azure AI', 'OpenAI', 'Langfuse'],
  },
  {
    slug: 'fraud-detection',
    title: 'Real-time Fraud Detection',
    status: 'In production',
    disciplines: ['Machine learning', 'Data engineering'],
    result: 'Analysts review the riskiest payments first, with the evidence beside them.',
    problem: 'Fraud changes quickly, and no team can check every payment by hand. A score is not enough either. An analyst has to see why a payment looks risky.',
    contribution: 'I designed and deployed fraud models over several versions, and built the path that brings their results into an analyst’s daily work.',
    work: [
      'Built the APIs, dashboards and screening tools around the models.',
      'Improved the streaming jobs that check risk rules against live payments.',
      'Helped move scoring to background workers, so it can grow without slowing the application.',
      'Brought risk scores and rule evidence together on one review screen.',
      'Helped deliver AI-assisted due diligence, which gives risk teams one report for each new business.',
    ],
    flow: [
      { name: 'Stream', detail: 'Payment events arrive as they happen.' },
      { name: 'Score', detail: 'Rules and machine learning models rate the risk.' },
      { name: 'Explain', detail: 'Each score shows the signals behind it.' },
      { name: 'Decide', detail: 'An analyst reviews the highest risks first.' },
    ],
    technologies: ['Python', 'Apache Flink', 'Kafka', 'Celery', 'Amazon Athena'],
  },
  {
    slug: 'data-streaming',
    title: 'Streaming & Lakehouse Platform',
    status: 'In production',
    disciplines: ['Data engineering', 'Platform and reliability'],
    result: 'Payment events reach fraud monitoring in under a second.',
    problem: 'Fraud monitoring needs every event at once. Finance needs months of history in one report. Neither should slow the databases that take payments.',
    contribution: 'I designed the streaming platform, then helped extend it with a lakehouse, so live data and long histories each have the right home.',
    work: [
      'Replaced fragile batch jobs with continuous data streams.',
      'Streamed database changes into analytics tables as they happen.',
      'Helped replace many batch jobs per large report with a single one.',
      'Compacted tables and batched writes, which cut heavy lookups from minutes to seconds.',
      'Built a deployment framework that keeps the settings of streaming jobs in version control.',
    ],
    flow: [
      { name: 'Capture', detail: 'Changes leave the source database as events.' },
      { name: 'Stream', detail: 'Jobs clean, join and enrich them in motion.' },
      { name: 'Store', detail: 'Lakehouse tables keep the full history.' },
      { name: 'Serve', detail: 'Dashboards, models and reports read their own copy.' },
    ],
    technologies: ['Kafka', 'Apache Flink', 'KSQL', 'Apache Iceberg', 'Amazon Athena', 'Python', 'MySQL', 'Docker'],
  },
  {
    slug: 'reporting',
    title: 'Business Intelligence & Analytics',
    status: 'In production',
    disciplines: ['Analytics and visualization', 'Data engineering'],
    result: 'Teams explore the numbers themselves and no longer prepare monthly reports by hand.',
    problem: 'A spreadsheet is out of date as soon as it is sent. Teams need numbers they can explore, trust and trace back to a source.',
    contribution: 'I built a business intelligence portal with more than 20 dashboards for product, finance and compliance teams. I have since redesigned it for more people and more data.',
    work: [
      'Gave finance and commercial teams a clear view of costs, fees and margins.',
      'Built checks that compare expected fees with actual invoices.',
      'Simplified the navigation and made the dashboards look and work alike.',
      'Removed repeated data requests, so pages load faster under heavier use.',
      'Gave reporting teams consistent data sources they could audit.',
    ],
    flow: [
      { name: 'Collect', detail: 'Data arrives from several systems.' },
      { name: 'Prepare', detail: 'Shared definitions give every team the same number.' },
      { name: 'Show', detail: 'Dashboards move from the summary to the detail.' },
      { name: 'Act', detail: 'Teams find the cause and decide what to change.' },
    ],
    technologies: ['Python', 'SQL', 'PHP', 'JavaScript', 'R', 'Amazon Athena'],
  },
  {
    slug: 'automation',
    title: 'Intelligent Automation',
    status: 'In production',
    disciplines: ['Automation', 'AI engineering'],
    result: 'Critical workflows run by themselves and save more than 100 hours of manual work.',
    problem: 'Reconciliation and similar work repeats every day. Automating it is easy to start and hard to trust, because files change and mistakes cost money.',
    contribution: 'I built early automations for finance and operations. I then created the framework our team used to move them to an AI-assisted platform with lower running costs.',
    work: [
      'Cut manual reconciliation work for the finance team by 90%.',
      'Moved key reconciliation workflows without interrupting the teams that depend on them.',
      'Added AI-assisted column matching for files with different layouts. Uncertain matches get a second check.',
      'Built bulk operations that check every request first and record a result for each row.',
    ],
    flow: [
      { name: 'Receive', detail: 'A file or request starts the work.' },
      { name: 'Match', detail: 'Its columns and records are lined up.' },
      { name: 'Check', detail: 'Rules and permissions are applied before anything runs.' },
      { name: 'Report', detail: 'People see each result and the exceptions.' },
    ],
    technologies: ['Python', 'Celery', 'Codex', 'Claude', 'Cron'],
  },
  {
    slug: 'access-management',
    title: 'Security & RBAC Modernization',
    status: 'Confidential',
    disciplines: ['Platform and reliability'],
    result: 'People and services get only the access their role needs.',
    problem: 'Access tends to grow over time. In older systems it can be hard to say who can see what, and harder to take it away.',
    contribution: 'I led the move to role-based access control for legacy systems and automated how teams grant and revoke access.',
    work: [
      'Automated onboarding and offboarding workflows.',
      'Made access logs available for audit reviews.',
      'Carried the same rules into analytics and AI tools, so people see the data they are responsible for.',
    ],
    flow: [
      { name: 'Join', detail: 'A role brings the access a person needs.' },
      { name: 'Work', detail: 'Actions are checked against that role and logged.' },
      { name: 'Review', detail: 'The logs are ready for an audit.' },
      { name: 'Leave', detail: 'Access is taken away automatically.' },
    ],
    technologies: ['PHP', 'MySQL', 'Linux', 'Gearman', 'Cron'],
  },
]

export const publicProjects = [
  {
    name: 'Kyra Technologies',
    category: 'Software development',
    url: 'https://www.kyra-technologies.com/',
    image: kyraTechnologies,
  },
  {
    name: 'Aurora Legacy',
    category: 'Financial advisory',
    url: 'https://aurora-legacy.com/',
    image: auroraLegacy,
  },
]
