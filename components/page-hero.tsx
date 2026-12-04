import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { ParallaxImage } from '@/components/parallax-image'
import { hero, heroKicker, heroShade, heroText, heroTitle } from '@/lib/styles'

type Props = {
  photo: { src: string; alt: string }
  crumb: string
  kicker: string
  title: ReactNode
  text: string
}

export function PageHero({ photo, crumb, kicker, title, text }: Props) {
  return (
    <section className={`${hero} min-h-[62svh] items-center`}>
      <ParallaxImage src={photo.src} alt={photo.alt} />
      <div className={heroShade} />
      <div className="mx-auto w-full max-w-[1260px] px-5 pt-28 pb-10 sm:px-8">
        <Breadcrumbs trail={[[crumb]]} />
        <span className={heroKicker}>{kicker}</span>
        <h1 className={heroTitle}>{title}</h1>
        <p className={heroText}>{text}</p>
      </div>
    </section>
  )
}
