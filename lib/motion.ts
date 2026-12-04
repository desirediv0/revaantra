// Shared Framer Motion variants. Scroll and image effects belong to GSAP (components/home/scroll-fx).
export const ease = [0.22, 1, 0.36, 1] as const

export const stagger = (children = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: children, delayChildren: delay } },
})

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export const wordUp = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.9, ease } },
}
