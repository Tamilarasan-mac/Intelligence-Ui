import { useState, useEffect } from 'react'
import { useTheme } from '@/lib/theme'
import { audio } from '@/lib/audio'
import { SoundPanel } from '@/components/SoundPanel'
import { ControlCenter } from '@/components/ControlCenter'
import { Palette, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About Me' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

type Panel = 'sound' | 'theme' | null

export function Nav() {
  const { theme } = useTheme()
  const [time, setTime] = useState(new Date())
  const [panel, setPanel] = useState<Panel>(null)
  const [soundEnabled, setSoundEnabled] = useState(audio.isEnabled())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => audio.subscribe(() => setSoundEnabled(audio.isEnabled())), [])

  const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const togglePanel = (next: Exclude<Panel, null>) => {
    if (panel === next) {
      audio.close()
      setPanel(null)
      return
    }
    audio.open()
    setPanel(next)
  }

  const controlClass = cn(
    'h-9 rounded-lg flex items-center justify-center gap-2 transition-colors',
    'bg-surface hover:bg-surface-strong text-ink',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  )

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50" aria-label="Main navigation">
        <div className="backdrop-blur-xl border-b border-line bg-nav transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Brand */}
            <a
              href="#home"
              className="flex items-center gap-2 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg shrink-0"
              onMouseEnter={() => audio.hover()}
              onClick={() => audio.click()}
            >
              <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/25 group-hover:scale-105 transition-transform">
                <span className="text-[10px] font-bold tracking-wider text-white">T</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-ink">
                TAMILARASAN
              </span>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
                  onMouseEnter={() => audio.hover()}
                  onClick={() => audio.click()}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              <span className="hidden xl:block text-xs font-mono tabular-nums text-ink-muted mr-1">
                {timeString}
              </span>

              <button
                type="button"
                className={cn(controlClass, 'w-9')}
                aria-label={soundEnabled ? 'Sound settings (on)' : 'Sound settings (muted)'}
                aria-expanded={panel === 'sound'}
                aria-haspopup="dialog"
                title="Sound settings"
                onMouseEnter={() => audio.hover()}
                onClick={() => togglePanel('sound')}
              >
                {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>

              <button
                type="button"
                className={cn(controlClass, 'px-2.5')}
                aria-label="Open control center"
                aria-expanded={panel === 'theme'}
                aria-haspopup="dialog"
                title="Control Center"
                onMouseEnter={() => audio.hover()}
                onClick={() => togglePanel('theme')}
              >
                <Palette size={15} />
                <span className="hidden lg:inline text-xs font-medium capitalize text-ink-soft">
                  {theme}
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <SoundPanel open={panel === 'sound'} onClose={() => setPanel(null)} />
      <ControlCenter open={panel === 'theme'} onClose={() => setPanel(null)} />
    </>
  )
}
