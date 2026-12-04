'use client'

import { useTheme, type Theme } from '@/lib/theme'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { AIBackground } from './three/AIBackground'

interface BackgroundProps {
  className?: string
  accentOverride?: string
}

const AMBIENT: Record<Theme, { primary: number; secondary: number; tertiary: number }> = {
  midnight: { primary: 0.22, secondary: 0.16, tertiary: 0.05 },
  graphite: { primary: 0.15, secondary: 0.11, tertiary: 0.06 },
  pearl: { primary: 0.14, secondary: 0.1, tertiary: 0.55 },
}

/**
 * AI Neural Network 3D Background with CSS fallback.
 * Features a colorful, futuristic 3D neural network animation with:
 * - Interconnected glowing nodes
 * - Flowing energy streams
 * - Central intelligence core with heartbeat
 * - Floating geometric particles
 * - Mouse interaction
 */
export function Background({ className, accentOverride }: BackgroundProps) {
  const { theme } = useTheme()
  const light = theme === 'pearl'
  const ambient = AMBIENT[theme]
  const [webglSupported, setWebglSupported] = useState(true)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      setWebglSupported(!!gl)
    } catch {
      setWebglSupported(false)
    }

    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  const primary = accentOverride ?? (light ? '#2563EB' : theme === 'graphite' ? '#60A5FA' : '#3B82F6')
  const secondary = light ? '#7C3AED' : theme === 'graphite' ? '#94A3B8' : '#6366F1'
  const tertiary = light ? '#CBD5E1' : '#FFFFFF'

  // Use CSS fallback if WebGL not supported or reduced motion preferred
  const useFallback = !webglSupported || prefersReducedMotion

  return (
    <div
      className={cn('fixed inset-0 -z-10 overflow-hidden bg-canvas', className)}
      aria-hidden="true"
    >
      {!useFallback ? (
        <AIBackground />
      ) : (
        // CSS Fallback - original ambient background
        <>
          {/* Grid ceiling */}
          <div className="console-grid absolute inset-x-0 top-0 h-[80vh]" />

          {/* Top light wash */}
          <div
            className="absolute inset-0"
            style={{
              background: light
                ? 'linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(250,250,249,0) 48%)'
                : `linear-gradient(180deg, ${primary}0f 0%, transparent 48%)`,
            }}
          />

          {/* Drifting ambient orbs */}
          <div
            className="absolute -top-[20%] -left-[15%] w-[55vw] h-[55vw] min-w-[380px] min-h-[380px] rounded-full blur-[120px] animate-drift-a will-change-transform"
            style={{ backgroundColor: primary, opacity: ambient.primary }}
          />
          <div
            className="absolute top-[32%] -right-[18%] w-[50vw] h-[50vw] min-w-[340px] min-h-[340px] rounded-full blur-[140px] animate-drift-b will-change-transform"
            style={{ backgroundColor: secondary, opacity: ambient.secondary }}
          />
          <div
            className="absolute -bottom-[28%] left-[15%] w-[48vw] h-[48vw] min-w-[320px] min-h-[320px] rounded-full blur-[130px] animate-drift-c will-change-transform"
            style={{ backgroundColor: tertiary, opacity: ambient.tertiary }}
          />

          {/* Lower vignette keeps content legible */}
          <div
            className="absolute inset-0"
            style={{
              background: light
                ? 'radial-gradient(ellipse at 50% 125%, rgba(15,23,42,0.07), transparent 62%)'
                : 'radial-gradient(ellipse at 50% 125%, rgba(0,0,0,0.6), transparent 66%)',
            }}
          />
        </>
      )}
    </div>
  )
}