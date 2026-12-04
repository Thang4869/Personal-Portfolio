import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      anchors: false,
    })
    const update = () => ScrollTrigger.update()
    const tick = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const sectionTriggers = Array.from(document.querySelectorAll<HTMLElement>('.site-shell > section[id]')).map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: 'top 74%',
        end: 'bottom 26%',
        toggleClass: { targets: section, className: 'is-scroll-active' },
      }),
    )

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!hash || hash.length < 2 || hash.startsWith('#/')) return
      const section = document.querySelector<HTMLElement>(hash)
      if (!section) return
      event.preventDefault()
      lenis.scrollTo(section, {
        offset: -Math.max(88, document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0),
        duration: 1.2,
        onComplete: () => {
          if (window.location.hash !== hash) history.replaceState(null, '', hash)
        },
      })
    }
    const refresh = () => ScrollTrigger.refresh()
    document.addEventListener('click', onAnchorClick)
    window.addEventListener('resize', refresh)
    ScrollTrigger.refresh()

    return () => {
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('resize', refresh)
      sectionTriggers.forEach((trigger) => trigger.kill())
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.off('scroll', update)
      lenis.destroy()
    }
  }, [enabled])
}