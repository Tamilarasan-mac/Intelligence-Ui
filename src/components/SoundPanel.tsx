import { useEffect, useRef, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Volume2,
  VolumeX,
  X,
  Play,
  Music2,
  Waves,
  Sparkles,
} from 'lucide-react'
import { audio } from '@/lib/audio'
import type { SoundKey } from '@/lib/sound'
import { cn } from '@/lib/utils'

const PREVIEWS: Array<{ key: SoundKey; label: string; hint: string }> = [
  { key: 'hover', label: 'Hover', hint: 'Cursor tick' },
  { key: 'click', label: 'Select', hint: 'Confirm' },
  { key: 'option', label: 'Option', hint: 'Filter change' },
  { key: 'back', label: 'Back', hint: 'Dismiss' },
  { key: 'launch', label: 'Launch', hint: 'Open project' },
  { key: 'theme', label: 'Theme', hint: 'Ambience shift' },
  { key: 'open', label: 'Panel Open', hint: 'Reveal' },
  { key: 'close', label: 'Panel Close', hint: 'Conceal' },
]

function Switch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  description: string
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-white/90">{label}</p>
        <p className="text-xs text-white/45 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        onMouseEnter={() => audio.hover()}
        className={cn(
          'relative w-11 h-6 rounded-full shrink-0 transition-colors duration-300',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-highlight focus-visible:ring-offset-2 focus-visible:ring-offset-midnight',
          checked ? 'bg-blue-highlight' : 'bg-white/15',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm',
            'transition-transform duration-300 ease-out',
            checked && 'translate-x-5',
          )}
        />
      </button>
    </div>
  )
}

interface SoundPanelProps {
  open: boolean
  onClose: () => void
}

export function SoundPanel({ open, onClose }: SoundPanelProps) {
  const settings = useSyncExternalStore(audio.subscribe, audio.getSettings, audio.getSettings)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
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
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  const volumePercent = Math.round(settings.volume * 100)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close sound settings"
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
            aria-labelledby="sound-panel-title"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className={cn(
              'fixed z-[60] top-[4.5rem] right-4 md:right-6',
              'w-[calc(100vw-2rem)] max-w-sm',
              'rounded-3xl border border-white/15',
              'bg-[#0b0e17]/95 backdrop-blur-2xl',
              'shadow-2xl shadow-black/60 overflow-hidden',
            )}
          >
            {/* Accent glow */}
            <div
              className="absolute -top-24 -right-20 w-56 h-56 rounded-full bg-blue-highlight/25 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative p-6">
              <header className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center border transition-colors',
                      settings.enabled
                        ? 'bg-blue-highlight/15 border-blue-highlight/40 text-blue-300'
                        : 'bg-white/5 border-white/10 text-white/40',
                    )}
                  >
                    {settings.enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  </div>
                  <div>
                    <h2
                      id="sound-panel-title"
                      className="font-display text-lg font-bold text-white leading-tight"
                    >
                      Sound System
                    </h2>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/45 mt-0.5">
                      Console Audio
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
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-highlight"
                  aria-label="Close sound settings"
                >
                  <X size={15} />
                </button>
              </header>

              <div className="space-y-5">
                <Switch
                  checked={settings.enabled}
                  onChange={(value) => {
                    audio.setEnabled(value)
                    if (value) audio.option()
                  }}
                  label="Interface Sounds"
                  description="Navigation and interaction feedback"
                />

                {/* Volume */}
                <div className={cn('transition-opacity', !settings.enabled && 'opacity-50')}>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <Waves size={14} className="text-blue-300" />
                      <span className="text-sm font-medium text-white/90">Volume</span>
                    </div>
                    <span className="text-xs font-mono text-white/50 tabular-nums">
                      {volumePercent}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={volumePercent}
                    disabled={!settings.enabled}
                    aria-label="Interface sound volume"
                    onChange={(event) => audio.setVolume(Number(event.target.value) / 100)}
                    onPointerUp={() => audio.option()}
                    onKeyUp={() => audio.option()}
                    onMouseEnter={() => audio.hover()}
                    className="sound-slider w-full h-1.5 rounded-full appearance-none cursor-pointer disabled:cursor-not-allowed"
                    style={{
                      background: `linear-gradient(to right, var(--color-blue-highlight, #3b82f6) ${volumePercent}%, rgba(255,255,255,0.12) ${volumePercent}%)`,
                    }}
                  />
                </div>

                <Switch
                  checked={settings.typing}
                  onChange={(value) => {
                    audio.setTypingEnabled(value)
                    if (value) audio.type()
                  }}
                  label="Typing Ticks"
                  description="Soft key feedback inside text fields"
                />

                {/* Sound previews */}
                <div className="pt-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Music2 size={14} className="text-blue-300" />
                    <span className="text-xs font-medium uppercase tracking-wider text-white/55">
                      Preview Tones
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {PREVIEWS.map((preview) => (
                      <button
                        key={preview.key}
                        type="button"
                        disabled={!settings.enabled}
                        onMouseEnter={() => audio.hover()}
                        onClick={() => audio.preview(preview.key)}
                        className={cn(
                          'group/preview flex items-center gap-2.5 px-3 py-2 rounded-xl',
                          'border border-white/10 bg-white/[0.04] text-left',
                          'hover:border-white/25 hover:bg-white/[0.08] transition-colors',
                          'disabled:opacity-40 disabled:cursor-not-allowed',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-highlight',
                        )}
                      >
                        <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover/preview:text-blue-300 group-hover/preview:border-blue-highlight/40 transition-colors shrink-0">
                          <Play size={11} className="translate-x-[1px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-white/85 truncate">
                            {preview.label}
                          </span>
                          <span className="block text-[10px] text-white/40 truncate">
                            {preview.hint}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] text-white/35">
                <Sparkles size={11} className="text-blue-300/70" />
                <span>Original synthesized tones · no external audio</span>
              </footer>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
