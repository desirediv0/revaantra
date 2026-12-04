'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type ReactNode, useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Drives every GSAP effect on the page from data attributes, so sections stay server components.
 *   data-hero-image  cinematic reveal, then scales with scroll
 *   data-reveal      staggers its children in
 *   data-clip        wipes an image frame open
 *   data-parallax    moves an oversized image slower than the page (desktop only)
 *   data-slide       drifts in from the side ("left" or "right")
 *   data-line        draws a rule
 * useGSAP reverts all tweens and ScrollTriggers on unmount.
 */
export function ScrollFx({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root.current)
      const onEnter = (trigger: Element) => ({ trigger, start: 'top 82%', once: true })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        all('[data-hero-image]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.25 },
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1.08, duration: 2, ease: 'power3.out' },
          )
          gsap.to(el.parentElement, {
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section'),
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        })
        all('[data-reveal]').forEach((el) => {
          gsap.from(el.children, {
            autoAlpha: 0,
            y: 40,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: onEnter(el),
          })
        })
        all('[data-clip]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.3,
              ease: 'power4.inOut',
              scrollTrigger: onEnter(el),
            },
          )
        })
        all('[data-line]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            duration: 1.2,
            ease: 'power3.inOut',
            scrollTrigger: onEnter(el),
          })
        })
      })

      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        all('[data-parallax]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })
        all('[data-slide]').forEach((el) => {
          gsap.from(el, {
            x: el.dataset.slide === 'left' ? -60 : 60,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <main ref={root} className="overflow-x-clip">
      {children}
    </main>
  )
}
