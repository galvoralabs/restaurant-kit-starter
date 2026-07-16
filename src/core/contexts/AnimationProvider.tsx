import { useReducedMotion } from 'framer-motion'
import { useMemo, type ReactNode } from 'react'
import type { AnimationLevel } from '../types'
import { resolveAnimationPreset } from '../utils/motion'
import { AnimationContext, type AnimationContextValue } from './animationContext'

export interface AnimationProviderProps {
  level: AnimationLevel
  children: ReactNode
}

export function AnimationProvider({ level, children }: AnimationProviderProps) {
  const reducedMotion = useReducedMotion() ?? false
  const effectiveLevel: AnimationLevel = reducedMotion ? 'minimal' : level

  const value = useMemo<AnimationContextValue>(
    () => ({
      level: effectiveLevel,
      preset: resolveAnimationPreset(level, reducedMotion),
      reducedMotion,
    }),
    [effectiveLevel, level, reducedMotion],
  )

  return <AnimationContext.Provider value={value}>{children}</AnimationContext.Provider>
}
