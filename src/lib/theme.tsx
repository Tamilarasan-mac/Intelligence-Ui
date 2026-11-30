import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'midnight' | 'graphite' | 'pearl'

export interface ThemeOption {
  id: Theme
  label: string
  tagline: string
  description: string
  swatches: [string, string, string]
  isLight: boolean
}

export const THEMES: ThemeOption[] = [
  {
    id: 'midnight',
    label: 'Midnight',
    tagline: 'Cinematic Dashboard',
    description: 'Deep navy glass, electric blue light, cinematic depth.',
    swatches: ['#080D1B', '#1E3A8A', '#3B82F6'],
    isLight: false,
  },
  {
    id: 'graphite',
    label: 'Graphite',
    tagline: 'Floating Glass',
    description: 'Neutral charcoal, silver edges, restrained control-center calm.',
    swatches: ['#121212', '#232323', '#CBD5E1'],
    isLight: false,
  },
  {
    id: 'pearl',
    label: 'Pearl',
    tagline: 'Pearl & Silver',
    description: 'Warm off-white, soft silver surfaces, precise cobalt accents.',
    swatches: ['#FAFAF9', '#E2E8F0', '#2563EB'],
    isLight: true,
  },
]

export const THEME_META_COLOR: Record<Theme, string> = {
  midnight: '#080D1B',
  graphite: '#121212',
  pearl: '#FAFAF9',
}

const STORAGE_KEY = 'portfolio-theme'

function isTheme(value: string | null): value is Theme {
  return value === 'midnight' || value === 'graphite' || value === 'pearl'
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isTheme(stored)) return stored
    // Migrate the original two-theme values.
    if (stored === 'dark') return 'midnight'
    if (stored === 'light') return 'pearl'
  } catch {
    /* storage unavailable */
  }
  return null
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'midnight'
  const stored = readStoredTheme()
  if (stored) return stored
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'pearl' : 'midnight'
}

interface ThemeContextType {
  theme: Theme
  isLight: boolean
  setTheme: (theme: Theme) => void
  cycleTheme: () => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme === 'pearl' ? 'light' : 'dark'

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'theme-color'
      document.head.appendChild(meta)
    }
    meta.content = THEME_META_COLOR[theme]

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  // Keep multiple tabs in sync.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return
      if (isTheme(event.newValue)) setThemeState(event.newValue)
      else if (event.newValue === 'dark') setThemeState('midnight')
      else if (event.newValue === 'light') setThemeState('pearl')
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setTheme = useCallback((next: Theme) => setThemeState(next), [])

  const cycleTheme = useCallback(() => {
    setThemeState((current) => {
      const index = THEMES.findIndex((option) => option.id === current)
      return THEMES[(index + 1) % THEMES.length].id
    })
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === 'pearl' ? 'midnight' : 'pearl'))
  }, [])

  const isLight = theme === 'pearl'

  return (
    <ThemeContext.Provider value={{ theme, isLight, setTheme, cycleTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
