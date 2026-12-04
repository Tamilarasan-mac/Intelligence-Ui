'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense, useRef, useEffect, useState } from 'react'
import { NeuralNetwork } from './NeuralNetwork'
import { IntelligenceCore } from './IntelligenceCore'
import { FloatingParticles } from './FloatingParticles'
import { useTheme } from '@/lib/theme'

interface AIBackgroundProps {
  className?: string
}

const COLORS = {
  midnight: {
    bg: 0x05070c,
    nodeColors: [
      0x00ffff, // cyan
      0x3b82f6, // blue
      0x8b5cf6, // violet
      0xa855f7, // purple
      0xd946ef, // magenta
      0x06b6d4, // turquoise
      0xf472b6, // pink
      0xfbbf24, // gold
    ],
    connectionColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xa855f7, 0xd946ef],
    particleColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xa855f7, 0xd946ef, 0x06b6d4, 0xf472b6, 0xfbbf24],
    coreColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xffffff],
  },
  graphite: {
    bg: 0x121212,
    nodeColors: [
      0x00ffff,
      0x3b82f6,
      0x8b5cf6,
      0xa855f7,
      0xd946ef,
      0x06b6d4,
      0xf472b6,
      0xfbbf24,
    ],
    connectionColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xa855f7, 0xd946ef],
    particleColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xa855f7, 0xd946ef, 0x06b6d4, 0xf472b6, 0xfbbf24],
    coreColors: [0x00ffff, 0x3b82f6, 0x8b5cf6, 0xffffff],
  },
  pearl: {
    bg: 0xfafaf9,
    nodeColors: [
      0x0891b2, // cyan-700
      0x2563eb, // blue-600
      0x7c3aed, // violet-600
      0x9333ea, // purple-600
      0xc026d3, // magenta-600
      0x0e7490, // turquoise-700
      0xdb2777, // pink-600
      0xb45309, // gold-600
    ],
    connectionColors: [0x0891b2, 0x2563eb, 0x7c3aed, 0x9333ea, 0xc026d3],
    particleColors: [0x0891b2, 0x2563eb, 0x7c3aed, 0x9333ea, 0xc026d3, 0x0e7490, 0xdb2777, 0xb45309],
    coreColors: [0x0891b2, 0x2563eb, 0x7c3aed, 0x000000],
  },
}

export function AIBackground({ className }: AIBackgroundProps) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  if (!mounted) {
    return (
      <div className={className} style={{ width: '100%', height: '100%', background: '#05070c' }} />
    )
  }

  const colors = COLORS[theme]

  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0, 50], fov: 45, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }}
        shadows={false}
        style={{ touchAction: 'none' }}
      >
        <color attach="background" args={['#05070c']} />
        <fog attach="fog" args={['#05070c', 10, 150]} />

        <Suspense fallback={null}>
          <SceneContent colors={colors} prefersReducedMotion={prefersReducedMotion} />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minZoom={0.5}
          maxZoom={3}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.15}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  )
}

function SceneContent({ colors, prefersReducedMotion }: { colors: typeof COLORS.midnight; prefersReducedMotion: boolean }) {
  const timeRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  useFrame((_, delta) => {
    if (!prefersReducedMotion) {
      timeRef.current += delta
    }
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <NeuralNetwork
        colors={colors}
        time={timeRef.current}
        mouse={mouseRef.current}
        prefersReducedMotion={prefersReducedMotion}
      />
      <IntelligenceCore
        colors={colors}
        time={timeRef.current}
        prefersReducedMotion={prefersReducedMotion}
      />
      <FloatingParticles
        colors={colors}
        time={timeRef.current}
        mouse={mouseRef.current}
        prefersReducedMotion={prefersReducedMotion}
      />
    </>
  )
}