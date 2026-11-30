import { useRef, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface BackgroundProps {
  className?: string
  theme: 'dark' | 'light'
}

const CANVAS_COUNT = 3

export function Background({ className, theme }: BackgroundProps) {
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([])
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const update = () => {
      setDimensions({ w: window.innerWidth, h: window.innerHeight })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    if (dimensions.w === 0 || dimensions.h === 0) return

    const ctxs = canvasRefs.current.map(
      (c) => c!.getContext('2d')!,
    ) as CanvasRenderingContext2D[]

    const blobs = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random() * dimensions.w,
      y: Math.random() * dimensions.h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: 150 + Math.random() * 400,
      hue: theme === 'light' ? 210 + i * 10 : 220 + i * 30,
    }))

    let animId: number

    const draw = () => {
      ctxs.forEach((ctx) => {
        ctx.clearRect(0, 0, dimensions.w, dimensions.h)
      })

      const ctx = ctxs[0]
      if (theme === 'dark') {
        blobs.forEach((b) => {
          const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius)
          grad.addColorStop(0, `hsla(${b.hue}, 60%, 8%, 0.35)`)
          grad.addColorStop(1, 'hsla(220, 40%, 4%, 0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2)
          ctx.fill()
        })
      }

      blobs.forEach((b) => {
        b.x += b.vx
        b.y += b.vy
        if (b.x < -500 || b.x > dimensions.w + 500) b.vx *= -1
        if (b.y < -500 || b.y > dimensions.h + 500) b.vy *= -1
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [dimensions.w, dimensions.h, theme])

  return (
    <div
      className={cn('fixed inset-0 -z-10 overflow-hidden', className)}
      aria-hidden="true"
    >
      {Array.from({ length: CANVAS_COUNT }).map((_, i) => (
        <canvas
          key={i}
          ref={(el) => {
            canvasRefs.current[i] = el
          }}
          className="absolute inset-0 w-full h-full"
          width={dimensions.w || 0}
          height={dimensions.h || 0}
        />
      ))}
    </div>
  )
}
