export interface Tool {
  name: string
  description: string
  url?: string
}

export const toolCategories: { category: string, items: Tool[] }[] = [
  {
    category: 'AI and machine learning',
    items: [
      { name: 'OpenAI', description: 'Language models for assistants, agents and data mapping.', url: 'https://openai.com/' },
      { name: 'Claude', description: 'Language models for analysis, agents and automation.', url: 'https://claude.com/' },
      { name: 'Azure AI', description: 'Azure ML, AI Search and Cognitive Services.', url: 'https://azure.microsoft.com/solutions/ai' },
      { name: 'LangChain', description: 'Connecting language models to tools and data.', url: 'https://www.langchain.com/' },
      { name: 'MCP', description: 'The Model Context Protocol, for giving AI tools safe access to internal systems.', url: 'https://modelcontextprotocol.io/' },
      { name: 'Langfuse', description: 'Tracing and evaluating language model applications.', url: 'https://langfuse.com/' },
      { name: 'Copilot Studio', description: 'Building assistants for Microsoft workplaces.', url: 'https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio' },
      { name: 'scikit-learn', description: 'Classification, clustering and model evaluation.', url: 'https://scikit-learn.org/' },
      { name: 'TensorFlow', description: 'Training neural networks.', url: 'https://www.tensorflow.org/' },
      { name: 'PyTorch', description: 'Training neural networks.', url: 'https://pytorch.org/' },
    ],
  },
  {
    category: 'Data platforms',
    items: [
      { name: 'Kafka', description: 'Event streaming and connectors, run on Confluent.', url: 'https://www.confluent.io/' },
      { name: 'Apache Flink', description: 'Rules, joins and reports calculated on live streams.', url: 'https://flink.apache.org/' },
      { name: 'KSQL', description: 'Stream transformations written in SQL.', url: 'https://www.confluent.io/product/ksqldb/' },
      { name: 'Apache Iceberg', description: 'Lakehouse tables that stay reliable as they grow.', url: 'https://iceberg.apache.org/' },
      { name: 'Amazon Athena', description: 'SQL over the lakehouse, without a server to run.', url: 'https://aws.amazon.com/athena/' },
      { name: 'MySQL', description: 'Relational data, replicas and query tuning.', url: 'https://www.mysql.com/' },
      { name: 'MongoDB', description: 'Document storage for flexible records.', url: 'https://www.mongodb.com/' },
    ],
  },
  {
    category: 'Analytics and visualization',
    items: [
      { name: 'Streamlit', description: 'Data applications built in Python.', url: 'https://streamlit.io/' },
      { name: 'R Shiny', description: 'Interactive dashboards and statistical reports.', url: 'https://shiny.posit.co/' },
      { name: 'Tableau', description: 'Visual reports for business teams.', url: 'https://www.tableau.com/' },
    ],
  },
  {
    category: 'Automation',
    items: [
      { name: 'Celery', description: 'Background workers for scoring and reconciliation.', url: 'https://docs.celeryq.dev/' },
      { name: 'Automation Anywhere', description: 'Robotic process automation for repetitive work.', url: 'https://www.automationanywhere.com/' },
      { name: 'Selenium', description: 'Browser automation and end-to-end tests.', url: 'https://www.selenium.dev/' },
      { name: 'Gearman', description: 'Background jobs shared across servers.', url: 'https://gearman.org/' },
      { name: 'Cron', description: 'Scheduled jobs across services.' },
    ],
  },
  {
    category: 'Cloud and operations',
    items: [
      { name: 'AWS', description: 'Databases, storage, monitoring and analytics.', url: 'https://aws.amazon.com/' },
      { name: 'Microsoft Azure', description: 'Application hosting and the Microsoft Graph API.', url: 'https://azure.microsoft.com/' },
      { name: 'Google Cloud', description: 'Cloud infrastructure and services.', url: 'https://cloud.google.com/' },
      { name: 'Huawei Cloud', description: 'Cloud infrastructure and services.', url: 'https://www.huaweicloud.com/intl/en-us/' },
      { name: 'Cloudflare', description: 'DNS, content delivery and edge monitoring.', url: 'https://www.cloudflare.com/' },
      { name: 'Docker', description: 'The same environment from development to production.', url: 'https://www.docker.com/' },
      { name: 'Linux', description: 'Servers, shell scripts and scheduled work.', url: 'https://www.kernel.org/' },
    ],
  },
  {
    category: 'Building and design',
    items: [
      { name: 'Claude Code', description: 'Agentic coding, reviews and refactoring.', url: 'https://claude.com/product/claude-code' },
      { name: 'Codex', description: 'Agentic coding and automated workflows.', url: 'https://openai.com/codex/' },
      { name: 'Cursor', description: 'Code editing with AI assistance.', url: 'https://cursor.com/' },
      { name: 'GitLab', description: 'Version control, pipelines and code review.', url: 'https://about.gitlab.com/' },
      { name: 'Postman', description: 'API development and testing.', url: 'https://www.postman.com/' },
      { name: 'Figma', description: 'Interface design and components.', url: 'https://www.figma.com/' },
    ],
  },
]
