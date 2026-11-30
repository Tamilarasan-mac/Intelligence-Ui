import * as React from 'react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code2,
  Server,
  Brain,
  Network,
  Database,
  Wrench,
} from 'lucide-react'
import { audio } from '@/lib/audio'
import { cn } from '@/lib/utils'
import { SKILLS, type SkillCategory } from '@/data/skills'

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  languages: Code2,
  backend: Server,
  ai: Brain,
  microservices: Network,
  database: Database,
  tools: Wrench,
}

const CATEGORY_ACCENTS: Record<string, string> = {
  languages: '#3B82F6',
  backend: '#6366F1',
  ai: '#10B981',
  microservices: '#F59E0B',
  database: '#EC4899',
  tools: '#8B5CF6',
}

const filters = [{ id: 'all', label: 'All Skills' }, ...SKILLS.map((c) => ({ id: c.id, label: c.label }))]

function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = CATEGORY_ICONS[category.id] || Code2
  const accent = CATEGORY_ACCENTS[category.id] || '#3B82F6'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      onMouseEnter={() => audio.hover()}
      className="group relative rounded-2xl border border-line bg-surface p-6 hover:border-line-strong hover:bg-surface-strong transition-colors overflow-hidden"
    >
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border"
            style={{ backgroundColor: `${accent}1a`, borderColor: `${accent}40`, color: accent }}
          >
            <Icon size={18} />
          </div>
          <h3 className="font-display font-bold text-ink text-lg leading-tight">
            {category.label}
          </h3>
        </div>
        <ul className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="px-3 py-1.5 rounded-lg bg-surface-strong border border-line text-xs font-medium text-ink-soft hover:text-ink hover:border-line-strong transition-colors cursor-default"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export function Skills() {
  const [active, setActive] = useState('all')

  const visible = active === 'all' ? SKILLS : SKILLS.filter((c) => c.id === active)

  return (
    <section
      id="skills"
      className="py-24 px-6 relative overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <h2
              id="skills-heading"
              className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mb-2"
            >
              Technical Library
            </h2>
            <p className="text-ink-muted max-w-md">
              A console shelf of the tools I use to build secure, scalable systems.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-ink-muted">{SKILLS.reduce((n, c) => n + c.skills.length, 0)} TECHNOLOGIES</span>
          </div>
        </header>

        {/* Category filters */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Skill categories"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={active === f.id}
              onClick={() => {
                audio.option()
                setActive(f.id)
              }}
              onMouseEnter={() => audio.hover()}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                active === f.id
                  ? 'bg-accent text-white border-accent shadow-lg shadow-accent/25'
                  : 'bg-surface text-ink-muted border-line hover:text-ink hover:border-line-strong',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-min">
          <AnimatePresence mode="popLayout">
            {visible.map((c) => (
              <SkillCard key={c.id} category={c} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
