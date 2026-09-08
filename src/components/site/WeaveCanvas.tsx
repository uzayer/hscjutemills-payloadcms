'use client'

import React from 'react'

import { cn } from '@/utilities/ui'

/**
 * The woven texture behind the hero and the contact section. Each cell of a 9px grid
 * gets either a horizontal or a vertical stitch depending on its parity, at an opacity
 * jittered by a hash of its coordinates, so the weave reads as cloth rather than as a
 * repeating tile. Ported from `reference/index.html`.
 */
export const WeaveCanvas: React.FC<{ className?: string }> = ({ className }) => {
  const ref = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const draw = () => {
      const ratio = window.devicePixelRatio || 1
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return

      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width, height)

      const step = 9

      for (let y = 0; y < height + step; y += step) {
        for (let x = 0; x < width + step; x += step) {
          let jitter = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1
          if (jitter < 0) jitter += 1

          context.fillStyle = `rgba(220, 196, 140, ${(0.05 + jitter * 0.09).toFixed(3)})`

          if (((x / step) | 0) % 2 === ((y / step) | 0) % 2) {
            context.fillRect(x, y + 1, step - 2.5, 2)
          } else {
            context.fillRect(x + 1, y, 2, step - 2.5)
          }
        }
      }
    }

    draw()

    let timer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(draw, 180)
    }

    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas aria-hidden className={cn('absolute inset-0 size-full', className)} ref={ref} />
}
