import { motion } from 'framer-motion'
import { Play, FileText, Send } from 'lucide-react'
import { audio } from '@/lib/audio'
import { useTheme } from '@/lib/theme'
import { Button } from '@/components/ui/button'

export function Hero() {
  useTheme()

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-12 text-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-highlight/10 rounded-full blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[35%] h-[35%] bg-blue-highlight/5 rounded-full blur-[100px]"
          aria-hidden="true"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-surface mb-6">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
          <span className="text-xs font-mono text-accent-ink">LIVE • CONSOLE READY</span>
        </div>

        <h1
          id="hero-heading"
          className="font-display text-5xl md:text-7xl font-bold tracking-tight text-ink mb-4 leading-tight"
        >
          <span className="block">HELLO, I'M TAMILARASAN</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500">
            JAVA BACKEND DEVELOPER
          </span>
        </h1>

        <p className="text-lg md:text-xl text-ink-soft max-w-lg mx-auto mb-10 font-light leading-relaxed">
          Building secure backend systems, scalable APIs, and intelligent AI-powered applications.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            href="#projects"
            onClick={() => audio.click()}
            onMouseEnter={() => audio.hover()}
          >
            <Play size={18} className="mr-2" />
            Explore Projects
          </Button>
          <Button
            variant="outline"
            size="lg"
            href="#resume"
            onClick={() => audio.click()}
            onMouseEnter={() => audio.hover()}
          >
            <FileText size={18} className="mr-2" />
            View Resume
          </Button>
          <Button
            variant="ghost"
            size="lg"
            href="#contact"
            onClick={() => audio.click()}
            onMouseEnter={() => audio.hover()}
          >
            <Send size={18} className="mr-2" />
            Contact Me
          </Button>
        </div>
      </motion.div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-ink-faint"
        aria-hidden="true"
      >
        <span className="text-xs font-mono">SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}
