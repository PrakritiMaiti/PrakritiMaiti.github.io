import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

/**
 * Cursor-following glow. Desktop pointer devices only -- it is pointless on
 * touch screens and distracting for users who prefer reduced motion.
 */
export default function Spotlight() {
  const reduced = usePrefersReducedMotion()
  const [pos, setPos] = useState(null)

  useEffect(() => {
    if (reduced) return
    if (!window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) return

    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setPos({ x: event.clientX, y: event.clientY }))
    }

    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  if (!pos) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 transition duration-300"
      style={{
        background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(45,212,191,0.07), transparent 70%)`
      }}
    />
  )
}
