export type ProjectId = 'finance' | 'document' | 'automation' | 'microservices'

export interface TechTag {
  name: string
  category: 'language' | 'framework' | 'database' | 'tool' | 'ai' | 'security'
}

export interface Project {
  id: ProjectId
  title: string
  category: string
  github?: string
  live?: string
  technologies: TechTag[]
  description: string
  keyFeatures: string[]
  architecture: string[]
  highlights: string[]
  artwork: string
  accentColor: string
}

export const PROJECTS: Project[] = [
  {
    id: 'finance',
    title: 'Finance & Collection Management System',
    category: 'Enterprise Backend Development',
    github: 'https://github.com/Tamilarasan-mac/Finance-Collection-Management-Case-Study',
    technologies: [
      { name: 'Java 17', category: 'language' },
      { name: 'Spring Boot 3.3', category: 'framework' },
      { name: 'Spring Data JPA', category: 'framework' },
      { name: 'Hibernate', category: 'framework' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'Flyway', category: 'tool' },
      { name: 'Spring Security', category: 'security' },
      { name: 'JWT', category: 'security' },
      { name: 'React', category: 'framework' },
      { name: 'TypeScript', category: 'language' },
    ],
    description:
      'A multi-tenant finance and collection management platform featuring modular backend architecture, financial accounting, loan management, collections, reporting, and secure authentication.',
    keyFeatures: [
      'Modular monolith architecture with nine domain modules',
      'Tenant isolation using tenant_id and Hibernate filters',
      'JWT access and refresh tokens with role-based authorization',
      'BCrypt password encryption',
      'API rate limiting using Bucket4j',
      'Double-entry accounting engine with immutable journal entries',
      'BigDecimal-based financial calculations',
      'Flyway database migrations and scheduled background jobs',
      'React dashboard with CSV/PDF exports',
    ],
    architecture: [
      'Client layer: React dashboard consuming REST APIs',
      'API Gateway / Controllers: request routing and validation',
      'Service layer: business logic per domain module',
      'Repository layer: Spring Data JPA + Hibernate over PostgreSQL',
      'Security: Spring Security + JWT filters',
      'Migrations: Flyway versioned SQL migrations',
    ],
    highlights: [
      'Nine isolated domain modules with tenant_id scoping',
      'Double-entry accounting with reversal corrections',
      'Immutable journal entries for audit compliance',
      'Scheduled background jobs for collections processing',
    ],
    artwork: '/assets/projects/finance.svg',
    accentColor: '#3B82F6',
  },
  {
    id: 'document',
    title: 'Document Intelligence (RAG & MCP Server)',
    category: 'AI Engineering',
    github: 'https://github.com/Tamilarasan-mac/document-intelligence',
    technologies: [
      { name: 'Java 21', category: 'language' },
      { name: 'Spring Boot 4', category: 'framework' },
      { name: 'Spring AI', category: 'ai' },
      { name: 'Ollama', category: 'ai' },
      { name: 'PostgreSQL', category: 'database' },
      { name: 'pgvector', category: 'database' },
      { name: 'Apache Tika', category: 'tool' },
      { name: 'MCP', category: 'tool' },
      { name: 'Docker', category: 'tool' },
    ],
    description:
      'An AI-powered document intelligence platform that ingests documents and enables context-grounded question answering using Retrieval-Augmented Generation.',
    keyFeatures: [
      'PDF, DOCX, and TXT ingestion via Apache Tika extraction',
      'Text chunking with vector embeddings using Ollama',
      'PostgreSQL pgvector with HNSW vector indexing',
      'Semantic similarity search with top-five retrieval',
      'Context-only LLM prompting with source filename and chunk references',
      'MCP search and Q&A tools integrated with Claude Desktop',
      'API key security and Docker infrastructure',
      'JUnit and Mockito test coverage',
    ],
    architecture: [
      'Ingestion: Document upload → Apache Tika extraction → text chunking',
      'Embeddings: Ollama vector embeddings per chunk',
      'Storage: Chunks + vectors in PostgreSQL pgvector (HNSW index)',
      'Retrieval: Semantic similarity search, top-five results',
      'Generation: Context-only LLM prompting with source citations',
      'Protocol: MCP search & Q&A tools exposed to Claude Desktop',
    ],
    highlights: [
      'RAG pipeline with pgvector HNSW indexing',
      'MCP tools for document search and Q&A',
      'Source-grounded answers with chunk-level citations',
      'Dockerized infrastructure for reproducible deployment',
    ],
    artwork: '/assets/projects/document.svg',
    accentColor: '#6366F1',
  },
  {
    id: 'automation',
    title: 'AI Automation Platform',
    category: 'AI & Workflow Automation',
    github: undefined,
    technologies: [
      { name: 'n8n', category: 'tool' },
      { name: 'OpenAI GPT-4.1', category: 'ai' },
      { name: 'WhatsApp Business Cloud API', category: 'tool' },
      { name: 'Telegram Bot API', category: 'tool' },
      { name: 'Meta Webhooks', category: 'tool' },
    ],
    description:
      'An AI-powered messaging automation platform built using n8n workflows and OpenAI integrations.',
    keyFeatures: [
      'WhatsApp AI assistant with OpenAI-generated responses',
      'Simple Memory integration for context retention',
      'Incoming-message filtering and automated WhatsApp replies',
      'Telegram AI chatbot',
      'Webhook-based automation with customer support prompts',
    ],
    architecture: [
      'Trigger: Meta webhooks / WhatsApp Business Cloud API',
      'Workflow: n8n orchestration with OpenAI GPT-4.1',
      'Memory: Simple Memory for conversation context',
      'Delivery: Automated replies via WhatsApp / Telegram Bot API',
    ],
    highlights: [
      'WhatsApp AI assistant and Telegram AI chatbot',
      'Webhook-driven automation flows',
      'Customer support prompt engineering',
    ],
    artwork: '/assets/projects/automation.svg',
    accentColor: '#10B981',
  },
  {
    id: 'microservices',
    title: 'Microservices Demo',
    category: 'Distributed Systems',
    github: 'https://github.com/Tamilarasan-mac/Microservice-Project',
    technologies: [
      { name: 'Java 17', category: 'language' },
      { name: 'Spring Boot 3', category: 'framework' },
      { name: 'Spring Cloud', category: 'framework' },
      { name: 'Eureka', category: 'tool' },
      { name: 'OpenFeign', category: 'tool' },
      { name: 'Docker', category: 'tool' },
    ],
    description:
      'A distributed application demonstrating communication between independently developed services.',
    keyFeatures: [
      'User service and Order service',
      'API Gateway for request routing',
      'Eureka service discovery',
      'OpenFeign inter-service communication',
      'Docker Compose orchestration',
      'Health-check-based startup sequencing',
      'Spring Boot Actuator for monitoring',
    ],
    architecture: [
      'Clients → API Gateway → service routing',
      'Eureka Server: service discovery and registration',
      'User Service: user management domain',
      'Order Service: order processing domain',
      'OpenFeign: declarative REST clients between services',
      'Docker Compose: multi-container local deployment',
    ],
    highlights: [
      'Eureka service discovery and registration',
      'OpenFeign declarative inter-service calls',
      'Spring Boot Actuator health endpoints',
      'Docker Compose local orchestration',
    ],
    artwork: '/assets/projects/microservices.svg',
    accentColor: '#F59E0B',
  },
]

export function getProject(id: ProjectId) {
  return PROJECTS.find((p) => p.id === id)
}
