import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { button, buttonRow, heroKicker } from '@/lib/styles'

type Props = {
  photo: { src: string; alt: string }
  kicker?: string
  title?: ReactNode
  text?: string
  primary?: [string, string]
  secondary?: [string, string]
}

export function EnquiryCTA({
  photo,
  kicker = 'Plan your stay',
  title = (
    <>
      Tell us when you are <em>coming to Haridwar.</em>
    </>
  ),
  text,
  primary = ['Send an enquiry', '/contact'],
  secondary = ['View our hotels', '/hotels'],
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal px-5 py-14 text-center text-white md:py-18">
      <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center">
        <span className={heroKicker}>{kicker}</span>
        <h2 className="my-5 text-4xl leading-tight md:text-5xl">{title}</h2>
        {text && <p className="mb-8 max-w-lg text-sm leading-loose text-white/85">{text}</p>}
        <div className={`${buttonRow} w-full max-w-xs justify-center sm:max-w-none`}>
          <Link href={primary[1]} className={button.gold}>
            {primary[0]} <ArrowUpRight size={16} />
          </Link>
          <Link href={secondary[1]} className={button.light}>
            {secondary[0]} <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
