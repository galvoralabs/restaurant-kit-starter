import { useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useCallback, useRef } from 'react'
import { useAnimation } from './useAnimation'

export function useTilt(intensity = 12) {
  const { preset } = useAnimation()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 30 })
  const springY = useSpring(y, { stiffness: 300, damping: 30 })
  const rotateX: MotionValue<number> = useTransform(springY, [-0.5, 0.5], [intensity, -intensity])
  const rotateY: MotionValue<number> = useTransform(springX, [-0.5, 0.5], [-intensity, intensity])

  const onMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!preset.tilt || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      x.set((event.clientX - rect.left) / rect.width - 0.5)
      y.set((event.clientY - rect.top) / rect.height - 0.5)
    },
    [preset.tilt, x, y],
  )

  const onMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return { ref, rotateX, rotateY, onMouseMove, onMouseLeave, enabled: preset.tilt }
}
