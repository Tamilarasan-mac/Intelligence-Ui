import type React from 'react'
import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, X, Check, Monitor, Sparkles } from 'lucide-react'
import { audio } from '@/lib/audio'
import { THEMES, useTheme, type Theme } from '@/lib/theme'
import { cn } from '@/lib/utils'

interface ControlCenterProps {
  open: boolean
  onClose: () => void
}

export function ControlCenter({ open, onClose }: ControlCenterProps) {
  const { theme, setTheme } = useTheme()
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        audio.close()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => {
      const index = THEMES.findIndex((option) => option.id === theme)
      optionRefs.current[index]?.focus()
    }, 80)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  const choose = (next: Theme) => {
    if (next === theme) {
      audio.option()
      return
    }
    setTheme(next)
    audio.theme()
  }

  const onOptionKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      return
    }
    event.preventDefault()
    const last = THEMES.length - 1
    let nextIndex = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = last
    optionRefs.current[nextIndex]?.focus()
    choose(THEMES[nextIndex].id)
  }

  const current = THEMES.find((option) => option.id === theme) ?? THEMES[0]

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close control center"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              audio.close()
              onClose()
            }}
            className="fixed inset-0 z-[55] bg-black/55 backdrop-blur-[3px] cursor-default"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="control-center-title"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
              'fixed z-[60] top-[4.5rem] right-4 md:right-6',
              'w-[calc(100vw-2rem)] max-w-md',
              'rounded-3xl border border-line-strong',
              'bg-panel backdrop-blur-2xl',
              'shadow-2xl shadow-black/50 overflow-hidden',
            )}
          >
            <div
              className="absolute -top-24 -right-20 w-56 h-56 rounded-full bg-accent/25 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative p-6">
              <header className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center border bg-accent-soft border-accent/40 text-accent-ink">
                    <Palette size={18} />
                  </div>
                  <div>
                    <h2
                      id="control-center-title"
                      className="font-display text-lg font-bold text-ink leading-tight"
                    >
                      Control Center
                    </h2>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mt-0.5">
                      Appearance
                    </p>
                  </div>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    audio.close()
                    onClose()
                  }}
                  onMouseEnter={() => audio.hover()}
                  className="w-8 h-8 rounded-lg bg-surface border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-strong transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Close control center"
                >
                  <X size={15} />
                </button>
              </header>

              <div
                role="radiogroup"
                aria-label="Color theme"
                className="space-y-2.5"
              >
                {THEMES.map((option, index) => {
                  const selected = option.id === theme
                  return (
                    <button
                      key={option.id}
                      ref={(el) => {
                        optionRefs.current[index] = el
                      }}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => choose(option.id)}
                      onMouseEnter={() => audio.hover()}
                      onKeyDown={(event) => onOptionKeyDown(event, index)}
                      className={cn(
                        'group/theme w-full flex items-center gap-4 p-3 rounded-2xl border text-left',
                        'transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                        selected
                          ? 'border-accent/50 bg-accent-soft shadow-lg shadow-accent/10'
                          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-strong',
                      )}
                    >
                      {/* Mini console preview */}
                      <div
                        className="relative w-16 h-12 rounded-xl overflow-hidden border border-line-strong shrink-0"
                        style={{ backgroundColor: option.swatches[0] }}
                        aria-hidden="true"
                      >
                        <div
                          className="absolute left-2 top-2 h-1.5 w-8 rounded-full"
                          style={{ backgroundColor: option.swatches[2], opacity: 0.9 }}
                        />
                        <div
                          className="absolute left-2 top-5 h-1 w-5 rounded-full"
                          style={{ backgroundColor: option.swatches[1] }}
                        />
                        <div
                          className="absolute right-2 bottom-2 w-4 h-4 rounded-md"
                          style={{ backgroundColor: option.swatches[1] }}
                        />
                        <div
                          className="absolute right-7 bottom-2 w-3 h-2 rounded-sm"
                          style={{ backgroundColor: option.swatches[2], opacity: 0.55 }}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-ink">{option.label}</span>
                          <span className="text-[9px] font-mono uppercase tracking-wider text-ink-faint">
                            {option.tagline}
                          </span>
                        </div>
                        <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                          {option.description}
                        </p>
                      </div>

                      <span
                        className={cn(
                          'w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors',
                          selected
                            ? 'bg-accent border-accent text-white'
                            : 'border-line-strong text-transparent',
                        )}
                        aria-hidden="true"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[10px] text-ink-faint">
                  <Monitor size={12} />
                  <span>Saved to this device</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted">
                  <Sparkles size={11} className="text-accent-ink" />
                  <span>{current.label.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
