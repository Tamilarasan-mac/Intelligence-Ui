import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/utils'
import { PROJECTS, type Project } from '@/data/projects'

interface ProjectTileProps {
  project: Project
  isSelected: boolean
  onSelect: (p: Project) => void
}

function ProjectTile({ project, isSelected, onSelect }: ProjectTileProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        audio.click()
        onSelect(project)
      }}
      className={cn(
        'relative group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300',
        'aspect-square w-64 md:w-80',
        isSelected
          ? 'ring-4 ring-blue-highlight ring-offset-2 ring-offset-midnight shadow-lg shadow-blue-highlight/30 scale-110'
          : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10',
      )}
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
      <div className="relative z-10 h-full flex flex-col p-5">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/70">
              {project.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-tight">
            {project.title}
          </h3>
        </div>
        <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ExternalLink size={16} className="text-white/60" />
          <span className="text-[11px] font-mono text-white/50">VIEW DETAILS</span>
        </div>
      </div>
    </motion.div>
  )
}

interface ProjectCarouselProps {
  onSelect: (p: Project) => void
  selected: Project | null
}

export function ProjectCarousel({ onSelect, selected }: ProjectCarouselProps) {
  return (
    <section
      id="projects"
      className="py-24 px-6 relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-12">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mb-2"
            >
              Project Library
            </h2>
            <p className="text-white/60 max-w-md">
              Console-curated engineering work. Select a tile to launch its cinematic detail.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-white/50">NAVIGATE WITH</span>
            <kbd className="px-2 py-1 rounded bg-white/10 border border-white/10 text-[10px] text-white">← →</kbd>
          </div>
        </div>

        <div className="relative">
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth snap-mandatory scrollbar-hide pb-4"
            role="list"
            aria-label="Project carousel"
          >
            {PROJECTS.map((p) => (
              <motion.div key={p.id} className="snap-start shrink-0" whileHover={{ scale: 1.02 }}>
                <ProjectTile project={p} isSelected={selected?.id === p.id} onSelect={onSelect} />
              </motion.div>
            ))}
          </div>

          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-20 hidden md:block"
            onClick={() => {
              audio.click()
              const container = document.querySelector('#projects .scroll-smooth')
              container?.scrollBy({ left: -320, behavior: 'smooth' })
            }}
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-20 hidden md:block"
            onClick={() => {
              audio.click()
              const container = document.querySelector('#projects .scroll-smooth')
              container?.scrollBy({ left: 320, behavior: 'smooth' })
            }}
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
