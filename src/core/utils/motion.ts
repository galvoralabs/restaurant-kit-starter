import { motion as motionTokens } from '../design/tokens'
import type { AnimationLevel } from '../types'

export const easeOut = motionTokens.ease.out
export const easePremium = motionTokens.ease.premium
export const motionDuration = motionTokens.duration
export const motionDistance = motionTokens.distance

export interface AnimationPreset {
  parallax: boolean
  tilt: boolean
  magnetic: boolean
  revealDistance: number
  staggerDelay: number
  duration: number
  float: boolean
}

export const animationPresets: Record<AnimationLevel, AnimationPreset> = {
  minimal: {
    parallax: false,
    tilt: false,
    magnetic: false,
    revealDistance: 12,
    staggerDelay: 0,
    duration: 0.4,
    float: false,
  },
  premium: {
    parallax: true,
    tilt: true,
    magnetic: true,
    revealDistance: 32,
    staggerDelay: 0.08,
    duration: 0.65,
    float: true,
  },
  immersive: {
    parallax: true,
    tilt: true,
    magnetic: true,
    revealDistance: 48,
    staggerDelay: 0.12,
    duration: 0.8,
    float: true,
  },
}

export function resolveAnimationPreset(
  level: AnimationLevel,
  reducedMotion: boolean,
): AnimationPreset {
  if (reducedMotion) {
    return animationPresets.minimal
  }
  return animationPresets[level]
}

export function createStaggerVariants(distance: number, duration: number) {
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: easeOut },
    },
  }
}

export const staggerItemVariants = createStaggerVariants(24, 0.6)
