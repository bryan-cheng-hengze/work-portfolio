export interface Tool {
  name: string
  description: string
  url?: string
  level?: 'Proficient' | 'Intermediate'
}

export const toolCategories: { category: string, items: Tool[] }[] = [
  {
    category: 'Development environment',
    items: [
      { name: 'Cursor', description: 'My main code editor, with AI assistance and extensions.' },
      { name: 'Git', description: 'Version control across projects.' },
      { name: 'GitLab', description: 'Source control and team code reviews.', url: 'https://www.gitlab.com/', level: 'Proficient' },
      { name: 'Terminal', description: 'Shell scripts and quick automation.' },
      { name: 'Postman', description: 'API development and testing with collections.' },
      { name: 'Codex', description: 'AI assistance for coding tasks.', url: 'https://openai.com/codex/', level: 'Proficient' },
    ],
  },
  {
    category: 'Cloud & AI',
    items: [
      { name: 'Microsoft Azure', description: 'Cognitive Services, Azure ML, AI Search and the Graph API.', url: 'https://www.azure.com/', level: 'Proficient' },
      { name: 'Microsoft Copilot Studio', description: 'Building generative AI agents.' },
      { name: 'LangChain', description: 'Connecting language models to tools and data.', url: 'https://www.langchain.com/', level: 'Proficient' },
      { name: 'AI Models / Agents', description: 'OpenAI, Anthropic, DeepSeek and Llama models.' },
      { name: 'OpenAI', description: 'Language models and agent development.', url: 'https://openai.com/', level: 'Proficient' },
      { name: 'Claude', description: 'AI assistance for analysis and development.', url: 'https://claude.com/', level: 'Proficient' },
      { name: 'Langfuse', description: 'Tracing and evaluating language model applications.', url: 'https://langfuse.com/', level: 'Proficient' },
    ],
  },
  {
    category: 'Backend & database',
    items: [
      { name: 'Docker', description: 'Consistent environments for application containers.', url: 'https://www.docker.com/', level: 'Proficient' },
      { name: 'AWS Console', description: 'Provisioning and managing cloud services.', url: 'https://aws.amazon.com/', level: 'Intermediate' },
      { name: 'phpMyAdmin', description: 'MySQL administration and exploratory queries.' },
      { name: 'Cloudflare', description: 'DNS, content delivery and edge configuration.', url: 'https://www.cloudflare.com/', level: 'Intermediate' },
      { name: 'Google Cloud', description: 'Cloud infrastructure and services.', url: 'https://cloud.google.com/', level: 'Intermediate' },
      { name: 'Huawei Cloud', description: 'Cloud resources and infrastructure.', url: 'https://www.huaweicloud.com/intl/en-us/', level: 'Intermediate' },
      { name: 'MongoDB', description: 'Document-oriented data storage.', url: 'https://www.mongodb.com/', level: 'Intermediate' },
    ],
  },
  {
    category: 'Data engineering',
    items: [
      { name: 'Confluent', description: 'Kafka event streaming.', url: 'https://www.confluent.io/', level: 'Intermediate' },
      { name: 'Apache Flink', description: 'Processing streams of events.', url: 'https://flink.apache.org/', level: 'Intermediate' },
      { name: 'Lakehouse', description: 'Combining data lake storage with warehouse analytics.', url: 'https://www.databricks.com/glossary/data-lakehouse', level: 'Intermediate' },
      { name: 'Streamlit', description: 'Interactive data apps built with Python.', url: 'https://www.streamlit.io/', level: 'Proficient' },
    ],
  },
  {
    category: 'Automation & workflow',
    items: [
      { name: 'Automation Anywhere', description: 'Robotic process automation for repetitive tasks.', url: 'https://www.automationanywhere.com/', level: 'Proficient' },
      { name: 'Selenium', description: 'Browser automation and end-to-end tests.', url: 'https://www.selenium.dev/', level: 'Intermediate' },
      { name: 'Cron', description: 'Scheduled jobs across services.' },
      { name: 'Gearman Worker', description: 'Background work distributed across machines.' },
    ],
  },
  {
    category: 'Frontend tooling',
    items: [
      { name: 'MCP Frontend Tools', description: 'Model Context Protocol tools for frontend work.' },
      { name: 'Figma', description: 'Collaborative design and interface components.' },
      { name: 'DevTools', description: 'Browser debugging and performance profiling.' },
      { name: 'Excalidraw', description: 'Whiteboarding and quick diagrams.' },
    ],
  },
  {
    category: 'Productivity',
    items: [
      { name: 'Google NotebookLM', description: 'Taking notes and summarizing research.' },
      { name: 'Slack / Telegram / Teams', description: 'Daily communication with teammates.' },
      { name: 'Trello', description: 'Planning projects and tracking tasks.' },
      { name: 'Miro', description: 'Shared whiteboards for planning and design.' },
    ],
  },
]
