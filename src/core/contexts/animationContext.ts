import { createContext } from 'react'
import type { AnimationLevel } from '../types'
import type { AnimationPreset } from '../utils/motion'

export interface AnimationContextValue {
  level: AnimationLevel
  preset: AnimationPreset
  reducedMotion: boolean
}

export const AnimationContext = createContext<AnimationContextValue | null>(null)
