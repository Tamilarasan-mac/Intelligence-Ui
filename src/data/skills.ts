export interface SkillCategory {
  id: string
  label: string
  skills: string[]
}

export const SKILLS: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    skills: ['Java 17', 'Java 21', 'SQL', 'TypeScript'],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    skills: [
      'Spring Boot 3',
      'Spring Boot 4',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'Spring Security',
      'JWT',
      'REST APIs',
      'Exception Handling',
      'Bean Validation',
      'MapStruct',
      'Lombok',
      'Bucket4j',
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    skills: [
      'Spring AI',
      'RAG',
      'MCP',
      'Ollama',
      'Vector Embeddings',
      'Semantic Search',
      'n8n',
      'OpenAI API',
      'Prompt Engineering',
    ],
  },
  {
    id: 'microservices',
    label: 'Microservices',
    skills: [
      'Spring Cloud',
      'Eureka',
      'API Gateway',
      'OpenFeign',
      'Spring Boot Actuator',
    ],
  },
  {
    id: 'database',
    label: 'Database & Testing',
    skills: [
      'PostgreSQL',
      'pgvector',
      'Flyway',
      'H2',
      'JDBC',
      'JUnit 5',
      'Mockito',
      'AssertJ',
      'Testcontainers',
      'Postman',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Frontend',
    skills: [
      'Docker',
      'Docker Compose',
      'Maven',
      'Git',
      'GitHub',
      'IntelliJ IDEA',
      'VS Code',
      'React 18',
      'Vite',
      'Tailwind CSS',
    ],
  },
]

export const PERSONAL = {
  name: 'Tamilarasan R.',
  title: 'Java Backend Developer',
  location: 'Chennai, India',
  tagline: 'BUILDING INTELLIGENT SYSTEMS. ENGINEERING BETTER SOLUTIONS.',
  summary:
    'I am a Java Backend Developer with a Bachelor of Computer Applications (BCA), focused on building secure backend applications, scalable REST APIs, microservices, and AI-powered applications.',
  introduction:
    "I'm a Java Backend Developer passionate about building secure, scalable, and intelligent applications. My interests include backend architecture, microservices, database engineering, and AI-powered solutions. I enjoy solving technical problems and continuously improving my engineering skills.",
  technicalInterests: [
    'Backend architecture',
    'Microservices',
    'Database engineering',
    'AI-powered solutions',
  ],
  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'J.J. College of Arts and Science',
      years: '2020–2023',
      gpa: '8.0/10',
    },
  ],
  social: {
    github: 'https://github.com/Tamilarasan-mac',
    linkedin: 'https://www.linkedin.com/in/tamilarasan-r--/',
    email: 'tamilarasanrajendran@outlook.com',
  },
}
