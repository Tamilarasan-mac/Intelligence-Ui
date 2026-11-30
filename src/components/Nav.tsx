import { useState, useEffect } from 'react'
import { useTheme } from '@/lib/theme'
import { audio } from '@/lib/audio'
import { Sun, Moon, Keyboard, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About Me' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const { theme, toggleTheme } = useTheme()
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" aria-label="Main navigation">
      <div
        className={cn(
          'backdrop-blur-md border-b border-white/5 bg-midnight/80',
          'transition-colors duration-300',
          theme === 'light' && 'bg-pearl/80 border-black/10',
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <div
            className="flex items-center gap-2 group cursor-pointer"
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') audio.click()
            }}
            onClick={() => audio.click()}
          >
            <div className="w-8 h-8 rounded-xl bg-blue-highlight flex items-center justify-center shadow-lg shadow-blue-highlight/25 group-hover:scale-105 transition-transform">
              <span className="text-[10px] font-bold tracking-wider">T</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              TAMILARASAN
            </span>
            {theme === 'light' && (
              <span className="font-display font-bold text-xl tracking-tight text-light-navy">
                TAMILARASAN
              </span>
            )}
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                onMouseEnter={() => audio.hover()}
                onClick={() => audio.click()}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-xs font-mono text-white/60">
              {timeString}
            </span>

            <button
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Sound settings"
              title="Sound"
              onMouseEnter={() => audio.hover()}
              onClick={() => {
                audio.click()
                audio.setEnabled(!audio.isEnabled())
              }}
            >
              <Keyboard size={16} />
            </button>

            <button
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Theme toggle"
              title="Theme"
              onMouseEnter={() => audio.hover()}
              onClick={() => {
                audio.click()
                audio.theme()
                toggleTheme()
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Control Center"
              title="Control Center"
              onMouseEnter={() => audio.hover()}
              onClick={() => {
                audio.click()
                audio.open()
              }}
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
