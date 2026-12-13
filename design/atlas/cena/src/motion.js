import { useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
function capabilities() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const light = !!navigator.connection?.saveData || navigator.deviceMemory <= 2
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
  return { reduced, light, fine }
}
export function useMotion(stopped = false) {
  const [settings, set] = useState(capabilities)
  useEffect(() => {
    const update = () => set(capabilities())
    const sources = [
      matchMedia('(prefers-reduced-motion: reduce)'),
      matchMedia('(hover:hover) and (pointer:fine)'),
      navigator.connection,
    ]
    sources.forEach((item) => item?.addEventListener('change', update))
    return () => sources.forEach((item) => item?.removeEventListener('change', update))
  }, [])
  const active = !settings.reduced && !settings.light && !stopped
  return { ...settings, active, enhanced: active && settings.fine }
}
// One owner per page. Native keyboard, anchors and touch keep their defaults.
export function useScroll({ active, enhanced }, root, scene) {
  useLayoutEffect(() => {
    if (!active) return
    const scroll = enhanced
      ? new Lenis({
          autoRaf: false,
          smoothWheel: true,
          lerp: 0.13,
          prevent: (el) => el.closest?.('dialog'),
        })
      : null
    const tick = (t) => scroll.raf(t * 1000)
    if (scroll) {
      scroll.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
    }
    const context = gsap.context(() => scene(gsap, gsap.utils.selector(root)), root)
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(refresh)
      context.revert()
      if (scroll) {
        gsap.ticker.remove(tick)
        scroll.destroy()
      }
    }
  }, [active, enhanced, root, scene])
}
