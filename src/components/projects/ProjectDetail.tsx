import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Layers, Code2, Database, Zap } from 'lucide-react'
import { audio } from '@/lib/audio'
import { getProject } from '@/data/projects'
import { PROJECT_ARTWORK } from './ProjectArtwork'
import { ARCHITECTURE_DIAGRAMS } from './ArchitectureDiagrams'

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  'Java 17': Zap,
  'Java 21': Zap,
  'Spring Boot 3': Zap,
  'Spring Boot 4': Zap,
  'Spring Data JPA': Database,
  Hibernate: Database,
  'Spring Security': Zap,
  JWT: Zap,
  React: Layers,
  TypeScript: Code2,
  PostgreSQL: Database,
  Flyway: Database,
  'Spring AI': Zap,
  Ollama: Zap,
  'Apache Tika': Code2,
  MCP: Code2,
  Docker: Zap,
  'Docker Compose': Zap,
  'n8n': Zap,
  'OpenAI API': Zap,
  'Spring MVC': Zap,
  'REST APIs': Code2,
  'Exception Handling': Code2,
  'Bean Validation': Code2,
  MapStruct: Code2,
  Lombok: Code2,
  Bucket4j: Zap,
  RAG: Zap,
  'Vector Embeddings': Database,
  'Semantic Search': Database,
  'Prompt Engineering': Code2,
  'Spring Cloud': Zap,
  Eureka: Database,
  'API Gateway': Zap,
  OpenFeign: Zap,
  'Spring Boot Actuator': Database,
  H2: Database,
  'JUnit 5': Code2,
  Mockito: Code2,
  AssertJ: Code2,
  Testcontainers: Database,
  Postman: Code2,
  Git: Code2,
  GitHub: Code2,
  'IntelliJ IDEA': Code2,
  'VS Code': Code2,
  'React 18': Layers,
  Vite: Zap,
  'Tailwind CSS': Code2,
  SQL: Database,
  pgvector: Database,
  JDBC: Database,
}

function TechBadge({ name }: { name: string }) {
  const Icon = ICON_MAP[name] || Code2
  return (
    <span className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-xs font-medium tracking-tight group">
      <Icon size={12} className="text-blue-300 group-hover:text-blue-400 transition-colors" />
      {name}
    </span>
  )
}

const sectionVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
}

export function ProjectDetail({ projectId, onClose }: { projectId: string; onClose: () => void }) {
  const project = getProject(projectId as any)
  const Artwork = PROJECT_ARTWORK[projectId]
  const Diagram = ARCHITECTURE_DIAGRAMS[projectId]

  React.useEffect(() => {
    audio.launch()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        audio.back()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [projectId, onClose])

  if (!project) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 bg-midnight/95 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          audio.back()
          onClose()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Project detail: ${project.title}`}
    >
      <div
        className="absolute inset-0 -z-1 overflow-hidden"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${project.accentColor}1a 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-10 flex flex-col px-6 pt-16 pb-12 overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-8 max-w-6xl mx-auto">
          <button
            onClick={() => {
              audio.back()
              onClose()
            }}
            className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            onMouseEnter={() => audio.hover()}
            aria-label="Back to console"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.accentColor }} />
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">
              {project.category}
            </span>
          </div>
        </div>

        <main className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 relative group">
              <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl shadow-black/50">
                <Artwork className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.slice(0, 6).map((t) => (
                  <TechBadge key={t.name} name={t.name} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <motion.div
                variants={sectionVariants}
                custom={1}
                className="mb-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.accentColor }} />
                  <span className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                    FEATURED PROJECT
                  </span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                  {project.title}
                </h1>
                <p className="text-xl text-white/70 leading-relaxed mb-8 max-w-lg">
                  {project.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:w-auto px-8 py-4 bg-blue-highlight text-white font-bold rounded-xl hover:bg-blue-highlight/90 transition-colors flex items-center justify-center gap-2"
                      onClick={() => audio.click()}
                      onMouseEnter={() => audio.hover()}
                    >
                      <ExternalLink size={18} />
                      View on GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:w-auto px-8 py-4 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                      onClick={() => audio.click()}
                      onMouseEnter={() => audio.hover()}
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          <motion.section
            variants={sectionVariants}
            custom={2}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Code2 size={18} className="text-blue-300" />
                <span className="font-bold text-white text-sm uppercase tracking-wider">Key Features</span>
              </div>
              <ul className="space-y-3 text-white/70 text-sm leading-relaxed">
                {project.keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/5 p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
              <div className="relative z-10 flex items-center gap-2 mb-4">
                <Layers size={18} className="text-blue-300" />
                <span className="font-bold text-white text-sm uppercase tracking-wider">Architecture</span>
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Diagram accent={project.accentColor} className="w-full h-full" />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={18} className="text-blue-300" />
                <span className="font-bold text-white text-sm uppercase tracking-wider">Development Highlights</span>
              </div>
              <ul className="space-y-3 text-white/70 text-sm leading-relaxed">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          <motion.section variants={sectionVariants} custom={3}>
            <div className="flex items-center gap-2 mb-6">
              <Database size={18} className="text-blue-300" />
              <span className="font-bold text-white text-sm uppercase tracking-wider">Technology Stack</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((t) => (
                <TechBadge key={t.name} name={t.name} />
              ))}
            </div>
          </motion.section>
        </main>

        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce"
          aria-hidden="true"
        >
          <span className="text-xs font-mono">PRESS ESC TO RETURN</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
