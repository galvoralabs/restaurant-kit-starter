import { useEffect, useState } from 'react'

/**
 * Tracks which menu chapter is most visible while scrolling.
 * Returns the active section id (without #) or null when above all chapters.
 */
export function useMenuChapterSpy(chapterIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const idsKey = chapterIds.join(',')

  useEffect(() => {
    const elements = chapterIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null)

    if (!elements.length) return

    const ratios = new Map<string, number>()

    const chapterTop = (element: HTMLElement) =>
      element.getBoundingClientRect().top + window.scrollY

    const pickActive = () => {
      let bestId: string | null = null
      let bestRatio = 0

      for (const [id, ratio] of ratios) {
        if (ratio > bestRatio) {
          bestRatio = ratio
          bestId = id
        }
      }

      if (bestRatio > 0) {
        setActiveId(bestId)
        return
      }

      const viewportAnchor = window.scrollY + window.innerHeight * 0.32
      const firstChapterTop = chapterTop(elements[0])

      if (viewportAnchor < firstChapterTop - 96) {
        setActiveId(null)
        return
      }

      let matchedId: string | null = null
      for (const element of elements) {
        if (viewportAnchor >= chapterTop(element) - 120) {
          matchedId = element.id
        }
      }

      setActiveId(matchedId)
    }

    const schedulePickActive = () => {
      window.requestAnimationFrame(pickActive)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        pickActive()
      },
      {
        rootMargin: '-18% 0px -50% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const element of elements) observer.observe(element)

    schedulePickActive()
    window.addEventListener('scroll', schedulePickActive, { passive: true })
    window.addEventListener('resize', schedulePickActive, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedulePickActive)
      window.removeEventListener('resize', schedulePickActive)
    }
  }, [idsKey, chapterIds])

  return activeId
}
