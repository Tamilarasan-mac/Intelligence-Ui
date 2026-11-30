import { motion } from 'framer-motion'
import {
  MapPin,
  GraduationCap,
  Mail,
  Sparkles,
  User,
} from 'lucide-react'
import { audio } from '@/lib/audio'
import { PERSONAL } from '@/data/skills'

const reveal: any = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.23, 1, 0.32, 1] },
  }),
}

export function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h2
            id="about-heading"
            className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight mb-2"
          >
            Player Profile
          </h2>
          <p className="text-ink-muted max-w-md">
            The developer behind the console.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Identity card */}
          <motion.div
            variants={reveal}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-3xl border border-line bg-surface p-8 overflow-hidden h-full">
              <div
                className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-accent/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                {/* Avatar */}
                <div className="relative w-28 h-28 mb-6">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 opacity-90" />
                  <div className="absolute inset-0 rounded-2xl flex items-center justify-center">
                    <span className="font-display text-4xl font-bold text-white">TR</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-canvas border-2 border-success" />
                </div>

                <h3 className="font-display text-2xl font-bold text-ink mb-1">
                  {PERSONAL.name}
                </h3>
                <p className="text-accent-ink font-medium mb-4">{PERSONAL.title}</p>

                <div className="space-y-2 text-sm text-ink-muted mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>{PERSONAL.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} />
                    <span>Bachelor of Computer Applications</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PERSONAL.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audio.click()}
                    onMouseEnter={() => audio.hover()}
                    className="w-9 h-9 rounded-lg bg-surface-strong border border-line flex items-center justify-center text-ink-soft hover:text-ink hover:border-line-strong transition-colors"
                    aria-label="GitHub profile"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2Z" />
                    </svg>
                  </a>
                  <a
                    href={PERSONAL.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audio.click()}
                    onMouseEnter={() => audio.hover()}
                    className="w-9 h-9 rounded-lg bg-surface-strong border border-line flex items-center justify-center text-ink-soft hover:text-ink hover:border-line-strong transition-colors"
                    aria-label="LinkedIn profile"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <a
                    href={`mailto:${PERSONAL.social.email}`}
                    onClick={() => audio.click()}
                    onMouseEnter={() => audio.hover()}
                    className="w-9 h-9 rounded-lg bg-surface-strong border border-line flex items-center justify-center text-ink-soft hover:text-ink hover:border-line-strong transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + education */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              variants={reveal}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="rounded-3xl border border-line bg-surface p-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-accent-ink" />
                <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Introduction
                </span>
              </div>
              <p className="text-ink-soft leading-relaxed text-lg">
                {PERSONAL.introduction}
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {PERSONAL.technicalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-full border border-accent/30 bg-accent-soft text-xs font-medium text-accent-ink"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={reveal}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="rounded-3xl border border-line bg-surface p-8"
            >
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap size={16} className="text-accent-ink" />
                <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Education
                </span>
              </div>
              {PERSONAL.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-line bg-surface-strong p-5"
                >
                  <div>
                    <h4 className="font-bold text-ink text-lg">{edu.degree}</h4>
                    <p className="text-ink-muted text-sm mt-1">{edu.institution}</p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-sm text-ink-soft font-medium">{edu.years}</p>
                    <p className="text-xs text-accent-ink mt-1">GPA {edu.gpa}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
