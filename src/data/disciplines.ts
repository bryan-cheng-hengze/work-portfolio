/** The six fields that Bryan's role covers. They appear in this order on the
    homepage and as the first groups on the Skills page. `project` is the slug of
    the project that shows the work best. */
export const disciplines = [
  {
    name: 'Data engineering',
    scope: 'Live event streams and a lakehouse that carries the heavy reporting.',
    project: 'data-streaming',
    skills: [
      { name: 'Event streaming', description: 'Pipelines that process events as they arrive and keep downstream systems current.' },
      { name: 'Change data capture', description: 'Database changes streamed into analytics tables as they happen.' },
      { name: 'Lakehouse design', description: 'Historical data organized for reporting without slowing live services.' },
      { name: 'Query performance', description: 'Compaction, batched writes and leaner queries that turn minutes into seconds.' },
    ],
  },
  {
    name: 'Analytics and visualization',
    scope: 'Dashboards that finance, operations and commercial teams use to decide.',
    project: 'reporting',
    skills: [
      { name: 'Dashboard design', description: 'Clear layouts, from a one-line summary down to a single record.' },
      { name: 'Financial analysis', description: 'Cost, fee and margin views that show where a number comes from.' },
      { name: 'Reconciliation', description: 'Matching large files and pointing people to the exceptions.' },
      { name: 'Self-service reporting', description: 'Consistent, auditable sources that teams can explore themselves.' },
    ],
  },
  {
    name: 'Machine learning',
    scope: 'Fraud models, from training and scoring to the screen where an analyst decides.',
    project: 'fraud-detection',
    skills: [
      { name: 'Risk scoring', description: 'Several generations of fraud models, used together with streaming rules.' },
      { name: 'Anomaly detection', description: 'Live signals compared with their normal pattern to find what is unusual.' },
      { name: 'Model serving', description: 'APIs and background workers that score without slowing the application.' },
      { name: 'Explainable results', description: 'Every score shown with the signals behind it.' },
    ],
  },
  {
    name: 'AI engineering',
    scope: 'Assistants and agents that answer from company data, within each person’s access.',
    project: 'ai-assistants',
    skills: [
      { name: 'Agent orchestration', description: 'Each request goes to the right model, tool or specialist agent.' },
      { name: 'Retrieval (RAG)', description: 'Answers grounded in internal documents instead of a model’s memory.' },
      { name: 'Tool integration', description: 'Standard connections that limit what AI tools can access on each person’s behalf.' },
      { name: 'LLM observability', description: 'User feedback linked to the exact response and trace.' },
    ],
  },
  {
    name: 'Automation',
    scope: 'Workflows that check their own results and leave people only the exceptions.',
    project: 'automation',
    skills: [
      { name: 'Process automation', description: 'Robotic process automation for reconciliation and other daily work.' },
      { name: 'AI-assisted data mapping', description: 'Files with new layouts matched to a standard structure, with a second check.' },
      { name: 'Controlled bulk operations', description: 'Permission checks, validation and a result for every row.' },
      { name: 'Background processing', description: 'Scheduled and queued jobs that scale apart from the web application.' },
    ],
  },
  {
    name: 'Platform and reliability',
    scope: 'Monitoring, recovery checks and secure access that keep payments dependable.',
    project: 'aiops',
    skills: [
      { name: 'Observability', description: 'One view of new and legacy services, with uptime reports for audits.' },
      { name: 'Incident response', description: 'Fewer false alarms, useful context and proof of recovery.' },
      { name: 'Access control', description: 'Role-based permissions in applications, analytics and AI tools.' },
      { name: 'Repeatable deployment', description: 'Containers and version-controlled settings for streaming jobs.' },
    ],
  },
]
