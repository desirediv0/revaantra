import { ArrowUpRight, HeartHandshake, Sparkles, UsersRound } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { EnquiryCTA } from '@/components/enquiry-cta'
import { HotelGrid } from '@/components/hotel-card'
import { PageHero } from '@/components/page-hero'
import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { finchEntry, finchReception, logo, parkHero } from '@/lib/hotel-data'
import { body, eyebrow, h2, sectionPad, textLink } from '@/lib/styles'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Our philosophy of professional hospitality, personalized service and memorable experiences in Haridwar.',
  openGraph: {
    title: 'About Revaantra SS Hospitality',
    description: 'A hospitality group grounded in care.',
  },
}

const values = [
  {
    Icon: HeartHandshake,
    tag: '01 / Personal',
    title: 'A genuine welcome',
    text: 'We believe every guest deserves to feel considered, comfortable and at ease.',
  },
  {
    Icon: Sparkles,
    tag: '02 / Professional',
    title: 'Care in the details',
    text: 'Attentive teams and a commitment to dependable, quality service shape each stay.',
  },
  {
    Icon: UsersRound,
    tag: '03 / Memorable',
    title: 'Room for togetherness',
    text: 'From a family visit to a group journey, we make space for meaningful moments.',
  },
]

export default function AboutPage() {
  return (
    <main>
      <PageHero
        photo={finchEntry}
        crumb="About us"
        kicker="Our story & approach"
        title={
          <>
            Hospitality is
            <br />
            <em>how we make you feel.</em>
          </>
        }
        text="A Revaantra welcome is thoughtful, personal and grounded in care."
      />
      <section className={`${sectionPad} grid items-center gap-10 md:grid-cols-2 lg:gap-24`}>
        <Reveal>
          <Image
            src={logo}
            alt="Revaantra SS Hospitality emblem"
            width={160}
            height={160}
            className="mb-7 size-32 rounded-full md:size-40"
          />
          <span className={eyebrow}>Revaantra SS Hospitality</span>
          <h2 className={h2}>
            Professional Hospitality.
            <br />
            <em>
              Personalized Service.
              <br />
              Memorable Experiences.
            </em>
          </h2>
        </Reveal>
        <Reveal className="flex flex-col gap-5">
          <p className={body}>
            We bring a considered approach to every stay. In Haridwar, our hotels welcome families,
            pilgrims, groups and travelers with a focus on comfort, dependable service and the small
            details that make a visit feel personal.
          </p>
          <p className={body}>
            Our portfolio includes Hotel Finch Grand and Park Prime—two distinct properties, each
            with its own character and guest experience.
          </p>
        </Reveal>
      </section>
      <section className={`${sectionPad} bg-surface`}>
        <div className="mb-7">
          <span className={eyebrow}>What guides us</span>
          <h2 className={h2}>
            Care, in every <em>interaction.</em>
          </h2>
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {values.map(({ Icon, tag, title, text }, i) => (
            <Reveal key={tag} delay={i * 0.08} className="border-t border-gold pt-7 pr-5">
              <Icon size={22} strokeWidth={1.5} className="mb-6 text-gold" />
              <span className="mb-3 block text-[10px] tracking-[0.15em] text-muted uppercase">
                {tag}
              </span>
              <h3 className="mb-3 text-2xl">{title}</h3>
              <p className="text-[13px] leading-loose text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className={`${sectionPad} grid items-center gap-10 md:grid-cols-2 lg:gap-24`}>
        <Photo src={finchReception.src} alt={finchReception.alt} />
        <Reveal>
          <span className={eyebrow}>Our vision and commitment</span>
          <h2 className={h2}>
            Every guest, <em>treated as family.</em>
          </h2>
          <p className={body}>
            Our commitment is a safe, comfortable and home-like stay, with genuine care and
            attention to detail that makes each visit memorable.
          </p>
        </Reveal>
      </section>
      <section
        className={`${sectionPad} grid items-center gap-10 bg-ivory md:grid-cols-2 lg:gap-24`}
      >
        <Reveal>
          <span className={eyebrow}>Professional and personal</span>
          <h2 className={h2}>
            Service with <em>attention.</em>
          </h2>
          <p className={`${body} mb-4`}>
            Professional hospitality means dependable basics: daily housekeeping, clean water and
            experienced staff at Hotel Finch Grand.
          </p>
          <p className={body}>
            Personalized experiences mean listening to what a family, pilgrim or group needs,
            including special dining requests.
          </p>
        </Reveal>
        <Photo src={parkHero.src} alt={parkHero.alt} />
      </section>
      <section className={sectionPad}>
        <div className="mb-7 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className={eyebrow}>The portfolio</span>
            <h2 className={h2}>
              Two ways to feel
              <br />
              <em>at home.</em>
            </h2>
          </div>
          <Link className={textLink} href="/hotels">
            Explore both hotels <ArrowUpRight size={15} />
          </Link>
        </div>
        <HotelGrid />
      </section>
      <EnquiryCTA
        photo={{
          src: '/images/finch-grand/photo-18-139.jpeg',
          alt: 'View from the Finch Grand rooftop',
        }}
      />
    </main>
  )
}
