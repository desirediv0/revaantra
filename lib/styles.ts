// Tailwind class sets shared by more than one page or component.
export const sectionPad =
  'px-5 py-10 sm:px-8 md:py-14 lg:px-[max(6%,calc((100%-1260px)/2))] lg:py-16'
export const eyebrow =
  'mb-3.5 block text-[11px] leading-normal tracking-[0.2em] text-gold-rich uppercase'
export const h2 = 'mb-5 text-4xl leading-[1.13] tracking-tight md:text-5xl'
export const body = 'max-w-lg text-sm leading-loose text-muted'
export const cover = 'object-cover'
export const zoom = 'object-cover transition-transform duration-700 group-hover:scale-105'
export const textLink =
  'relative inline-flex w-fit items-center gap-2 py-2.5 text-[11px] font-semibold tracking-wider uppercase after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform hover:after:origin-left hover:after:scale-x-100'
export const caption =
  'absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-3 pt-8 pb-3 text-[10px] tracking-widest text-white uppercase md:px-4'

const buttonBase =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 border px-6 text-[11px] font-semibold tracking-widest uppercase transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0'
export const button = {
  gold: `${buttonBase} border-transparent bg-gold text-charcoal hover:bg-white`,
  dark: `${buttonBase} border-transparent bg-charcoal text-white hover:bg-gold hover:text-charcoal`,
  light: `${buttonBase} border-white/50 text-white hover:border-gold hover:text-gold`,
  outline: `${buttonBase} border-border text-foreground hover:border-gold`,
}
export const buttonRow = 'flex flex-col gap-3 sm:flex-row sm:flex-wrap'

export const hero = 'relative isolate flex overflow-hidden bg-charcoal text-white'
export const heroShade =
  'absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/45 to-black/10'
export const heroTitle =
  'mt-5 mb-5 text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl'
export const heroText = 'mb-8 max-w-xl text-sm leading-loose text-white/85 md:text-base'
export const heroKicker = 'block text-[11px] tracking-[0.22em] text-gold uppercase'
