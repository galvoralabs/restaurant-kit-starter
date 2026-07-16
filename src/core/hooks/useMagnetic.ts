import { useMotionValue, useSpring } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { useAnimation } from './useAnimation'

export function useMagnetic(strength = 0.35) {
  const { preset } = useAnimation()
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 250, damping: 20 })
  const springY = useSpring(y, { stiffness: 250, damping: 20 })

  const onMouseMove = useCallback(
    (event: React.MouseEvent) => {
      if (!preset.magnetic || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
      y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
    },
    [preset.magnetic, strength, x, y],
  )

  const onMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return { ref, x: springX, y: springY, onMouseMove, onMouseLeave, enabled: preset.magnetic }
}
