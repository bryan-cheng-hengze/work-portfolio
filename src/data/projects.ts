import auroraLegacy from '@/assets/cinema/aurora-legacy.png'
import kyraTechnologies from '@/assets/cinema/kyra-technologies.png'

export interface Project {
  slug: string
  title: string
  /** Only publish a delivery stage when it is confirmed and public. */
  status?: 'In production' | 'Confidential' | 'Pilot'
  audience?: string
  /** Names from disciplines.ts. */
  disciplines: string[]
  /** One verified result. The homepage, the index and the article all use it. */
  result: string
  problem: string
  contribution: string
  work: string[]
  /** The system in four steps, without private detail. */
  flow: { name: string, detail: string }[]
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
      'Helped standardize how approved AI tools connect to company systems.',
      'Helped improve an assistant that answers customers’ payment questions.',
    ],
    flow: [
      { name: 'Ask', detail: 'A person asks a question in plain language.' },
      { name: 'Route', detail: 'The request goes to the right model, tool or agent.' },
      { name: 'Check', detail: 'Only data within that person’s access is read.' },
      { name: 'Answer', detail: 'The answer keeps its trace, ready for feedback.' },
    ],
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
      'Brought risk scores and rule evidence together on one review screen.',
    ],
    flow: [
      { name: 'Stream', detail: 'Payment events arrive as they happen.' },
      { name: 'Score', detail: 'Rules and machine learning models rate the risk.' },
      { name: 'Explain', detail: 'Each score shows the signals behind it.' },
      { name: 'Decide', detail: 'An analyst reviews the highest risks first.' },
    ],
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
  },
  {
    slug: 'ai-ml-infrastructure',
    title: 'AI & ML Processing Infrastructure',
    status: 'In production',
    audience: 'Engineering and operations teams',
    disciplines: ['Platform and reliability', 'Machine learning', 'Automation'],
    result: 'Scoring and reconciliation can run in the background while the application stays responsive.',
    problem: 'An analyst checking a payment needs an answer now. Scoring a batch of payments takes longer. When both compete for the same resources, a busy period can slow down every request.',
    contribution: 'I helped launch a service that runs longer jobs independently of the application. I built controls for scheduling jobs and grouping work into batches.',
    work: [
      'Helped move fraud scoring and reconciliation into background processing.',
      'Scheduled routine maintenance and prepared frequently used data in advance.',
      'Batched updates so the service could save many results in a single write.',
    ],
    flow: [
      { name: 'Submit', detail: 'A request or schedule starts a job.' },
      { name: 'Queue', detail: 'The job waits for processing capacity.' },
      { name: 'Process', detail: 'Workers run the job independently of the application.' },
      { name: 'Return', detail: 'The results become available for review.' },
    ],
  },
  {
    slug: 'ai-portfolio-management',
    title: 'AI Portfolio & Resource Management',
    audience: 'Team leads',
    disciplines: ['Analytics and visualization', 'AI engineering'],
    result: 'Team leads can see who has time for a new AI project and which deadlines might conflict.',
    problem: 'Two projects can look achievable on their own and still need the same people at the same time. Leads also need to know which AI services teams use and what they cost.',
    contribution: 'I helped build a shared timeline that shows where projects compete for the same people. I also built reports that let leads compare AI adoption with spending before deciding where to invest.',
    work: [
      'Brought existing work items into a shared plan across departments.',
      'Connected delivery dates to individual workloads.',
      'Added a history of changes so teams could see how the plan evolved.',
      'Made it possible to review AI usage and spending together.',
    ],
    flow: [
      { name: 'Collect', detail: 'Teams bring requests and existing commitments into one plan.' },
      { name: 'Prioritize', detail: 'Leads decide which work should come first.' },
      { name: 'Plan', detail: 'They compare dates with the people available.' },
      { name: 'Review', detail: 'Delivery progress, adoption and cost inform the next decision.' },
    ],
  },
  {
    slug: 'ai-quality',
    title: 'AI Quality & Observability',
    audience: 'AI engineers',
    disciplines: ['AI engineering', 'Platform and reliability'],
    result: 'Engineers can trace a reported problem back to the exact answer a user received.',
    problem: 'Running the same question twice can produce different answers. When a user reports a mistake, trying the question again can hide the very issue the team needs to investigate.',
    contribution: 'I built a review workflow that keeps feedback with the original response and the steps that produced it. Engineers can investigate what happened even when a request ended before the user got an answer.',
    work: [
      'Linked each report to the response the user was reviewing.',
      'Included failed and interrupted requests in the review process.',
      'Brought feedback into one view so the team could decide which issues to tackle first.',
    ],
    flow: [
      { name: 'Capture', detail: 'The assistant records the steps behind a request.' },
      { name: 'Flag', detail: 'A user marks a response that needs attention.' },
      { name: 'Inspect', detail: 'An engineer follows the original sequence of events.' },
      { name: 'Prioritize', detail: 'The team uses the evidence to choose what to improve.' },
    ],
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
  },
  {
    slug: 'financial-intelligence',
    title: 'Financial Intelligence & Pricing',
    audience: 'Finance and commercial teams',
    disciplines: ['Analytics and visualization', 'Data engineering'],
    result: 'Finance can trace a change in margin back to the fees behind it.',
    problem: 'A monthly total can show that costs changed without explaining why. Finance needs to know whether a difference came from the expected price, the actual charge or the mix of payments.',
    contribution: 'I built tools to compare expected fees with invoices and investigate differences in profitability. I also helped standardize the fee calculations used for billing.',
    work: [
      'Built invoice checks that highlight where expected and actual fees differ.',
      'Added views that let analysts follow a change in margin down to its cost components.',
      'Made earlier comparisons available so teams could investigate changes over time.',
      'Reviewed changes to how the billing system applies agreed rates.',
    ],
    flow: [
      { name: 'Calculate', detail: 'Agreed rates give the expected cost.' },
      { name: 'Compare', detail: 'Finance checks that expectation against the invoice.' },
      { name: 'Explain', detail: 'Analysts narrow a difference to the charges behind it.' },
      { name: 'Review', detail: 'Commercial teams can see the effect on margin.' },
    ],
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
  },
  {
    slug: 'business-development',
    title: 'Business Development Intelligence',
    status: 'Pilot',
    audience: 'Sales teams',
    disciplines: ['Automation', 'Analytics and visualization'],
    result: 'A pilot lets sales teams research prospects, assess fit and plan follow-ups in one place.',
    problem: 'Finding a potential customer is only the first step. A sales representative also needs to know why the business might be a fit and what to do next.',
    contribution: 'I built the first version of a prospecting tool and delivered it to the business development team for testing.',
    work: [
      'Built a way to find and research potential customers.',
      'Added a qualification step so representatives could decide which prospects to pursue.',
      'Kept follow-up progress alongside the original research.',
    ],
    flow: [
      { name: 'Discover', detail: 'A representative finds a potential customer.' },
      { name: 'Research', detail: 'They review what the business does.' },
      { name: 'Qualify', detail: 'They decide whether to pursue the opportunity.' },
      { name: 'Follow up', detail: 'They record progress and the next action.' },
    ],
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
  },
  {
    slug: 'business-verification',
    title: 'AI-Powered Business Verification',
    audience: 'Risk and compliance teams',
    disciplines: ['AI engineering', 'Automation'],
    result: 'Reviewers can check an AI-assisted business assessment against the evidence in the same report.',
    problem: 'A business applying to accept payments may describe its services differently on its website and its application. A reviewer needs to spot those differences and decide which ones matter.',
    contribution: 'I helped the team bring AI into the application review process. My role was to review changes to how the system assesses risk and presents the evidence for a person to evaluate.',
    work: [
      'Contributed to AI analysis of public business websites.',
      'Reviewed how verification and screening results informed the risk assessment.',
      'Helped combine the findings and supporting evidence in one report.',
    ],
    flow: [
      { name: 'Gather', detail: 'The review starts with the application and public business information.' },
      { name: 'Assess', detail: 'AI helps identify details that warrant attention.' },
      { name: 'Compare', detail: 'Verification results sit alongside the supporting evidence.' },
      { name: 'Decide', detail: 'A reviewer decides whether the application needs further checks.' },
    ],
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
