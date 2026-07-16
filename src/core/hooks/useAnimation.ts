import { useContext } from 'react'
import { AnimationContext } from '../contexts/animationContext'
import { animationPresets } from '../utils/motion'

export function useAnimation() {
  const context = useContext(AnimationContext)
  if (!context) {
    return {
      level: 'premium' as const,
      preset: animationPresets.premium,
      reducedMotion: false,
    }
  }
  return context
}
