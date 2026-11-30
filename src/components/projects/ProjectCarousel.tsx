import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Link, Play } from 'lucide-react'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/utils'
import { PROJECTS, type Project } from '@/data/projects'
import { PROJECT_ARTWORK } from './ProjectArtwork'

interface ProjectTileProps {
  project: Project
  isSelected: boolean
  onSelect: (p: Project) => void
}

export function ProjectTile({ project, isSelected, onSelect }: ProjectTileProps) {
  const Artwork = PROJECT_ARTWORK[project.id]

  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onMouseEnter={() => audio.hover()}
      onClick={() => {
        audio.click()
        onSelect(project)
      }}
      className={cn(
        'relative group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-500',
        'aspect-square w-64 md:w-80 flex flex-col',
        isSelected
          ? 'ring-4 ring-accent ring-offset-2 ring-offset-canvas shadow-2xl shadow-accent/30 scale-110 z-20 border-line-strong'
          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-strong',
      )}
    >
      {/* Focus glow overlay */}
      {isSelected && (
        <div className="absolute inset-0 rounded-2xl bg-white/10 blur-[20px] opacity-60" />
      )}

      <div className="relative flex-1">
        <Artwork className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="p-4 flex flex-col gap-2 pt-auto">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
          <span className="text-[10px] font-medium uppercase tracking-wider text-ink-soft">
            {project.category}
          </span>
        </div>
        <h3 className="font-bold text-ink group-hover:text-accent-ink transition-colors leading-tight">
          {project.title}
        </h3>
        <div className="mt-2 flex items-center justify-between opacity-70 group-hover:opacity-100 transition-opacity">
          <ExternalLink size={16} className="text-ink-muted" />
          <span className="text-[11px] font-mono text-ink-faint">VIEW DETAILS</span>
        </div>
      </div>
    </motion.div>
  )
}

interface ProjectCarouselProps {
  onSelect: (p: Project) => void
  selected: Project | null
  onLaunch: (id: string) => void
}

const tileVariants: any = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
}

export function ProjectCarousel({ onSelect, selected, onLaunch }: ProjectCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const selectedId = selected?.id

  const scrollLeft = () => {
    audio.click()
    containerRef.current?.scrollBy({ left: -340, behavior: 'smooth' })
  }
  const scrollRight = () => {
    audio.click()
    containerRef.current?.scrollBy({ left: 340, behavior: 'smooth' })
  }

  return (
    <section
      id="projects"
      className="py-24 px-6 relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mb-2"
            >
              Project Library
            </h2>
            <p className="text-ink-muted max-w-md">
              Console-curated engineering work. Select a tile to reveal its cinematic detail.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-ink-muted">NAVIGATE WITH</span>
            <kbd className="px-2 py-1 rounded bg-surface-strong border border-line text-[10px] text-ink">← →</kbd>
          </div>
        </header>

        {/* Selected project preview panel (replaces carousel when open) */}
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="relative mb-12 rounded-3xl border border-line bg-surface p-8 md:p-12 shadow-2xl shadow-black/30 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                <div className="w-48 md:w-64 h-48 md:h-64 rounded-2xl overflow-hidden border border-line bg-surface flex-shrink-0">
                  {(() => {
                    if (!selected) return null
                    const Artwork = PROJECT_ARTWORK[selected.id]
                    return <Artwork className="w-full h-full object-cover opacity-90" />
                  })()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: selected.accentColor }} />
                    <span className="text-xs font-medium uppercase tracking-wider text-ink-soft">
                      {selected.category}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-ink leading-tight mb-4">
                    {selected.title}
                  </h2>
                  <p className="text-ink-soft leading-relaxed mb-8 max-w-xl">
                    {selected.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {selected.technologies.slice(0, 8).map((t) => (
                      <span
                        key={t.name}
                        className="px-3 py-1.5 rounded-full border border-line bg-surface-strong text-xs font-medium text-accent-ink"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => {
                        audio.click()
                        onLaunch(selected.id)
                      }}
                      onMouseEnter={() => audio.hover()}
                      className="flex-1 sm:w-auto px-8 py-4 bg-accent text-white font-bold rounded-xl hover:brightness-110 transition-colors flex items-center justify-center gap-2"
                    >
                      <Play size={18} />
                      Launch Detail
                    </button>
                    {selected.github && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:w-auto px-8 py-4 border border-line-strong text-ink font-bold rounded-xl hover:bg-surface-strong transition-colors flex items-center justify-center gap-2"
                        onClick={() => audio.click()}
                        onMouseEnter={() => audio.hover()}
                      >
                        <Link size={18} />
                        GitHub
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      audio.back()
                      onSelect(selected)
                    }}
                    onMouseEnter={() => audio.hover()}
                    className="mt-6 text-xs font-mono text-ink-muted hover:text-ink underline decoration-line-strong hover:decoration-ink transition-all"
                  >
                    ← Back to library
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div
                ref={containerRef}
                className="flex gap-6 overflow-x-auto scroll-smooth snap-mandatory scrollbar-hide pb-8"
                role="list"
                aria-label="Project carousel"
              >
                {PROJECTS.map((p) => (
                  <motion.div
                    key={p.id}
                    className="snap-start shrink-0"
                    variants={tileVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <ProjectTile
                      project={p}
                      isSelected={selectedId ? selectedId === p.id : false}
                      onSelect={onSelect}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-between mt-6 hidden md:flex">
                <button
                  onClick={scrollLeft}
                  className="w-10 h-10 rounded-full bg-surface border border-line-strong flex items-center justify-center text-ink hover:bg-surface-strong transition-colors"
                  aria-label="Scroll left"
                  disabled={!containerRef.current || containerRef.current.scrollLeft <= 0}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={scrollRight}
                  className="w-10 h-10 rounded-full bg-surface border border-line-strong flex items-center justify-center text-ink hover:bg-surface-strong transition-colors"
                  aria-label="Scroll right"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
