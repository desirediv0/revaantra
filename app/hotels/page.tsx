import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { EnquiryCTA } from '@/components/enquiry-cta'
import { PageHero } from '@/components/page-hero'
import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { finchEntry, finchHero, parkHero } from '@/lib/hotel-data'
import { body, button, eyebrow, h2, sectionPad } from '@/lib/styles'

export const metadata: Metadata = {
  title: 'Our Hotels',
  description:
    'Discover Hotel Finch Grand and Park Prime, two distinct stays in Haridwar by Revaantra SS Hospitality.',
  openGraph: {
    title: 'Our Hotels | Revaantra SS Hospitality',
    description: 'Two addresses in Haridwar. One warm welcome.',
  },
}

const finchPoints = [
  '35 rooms',
  'Group stays and Char Dham Yatra groups',
  'Rooftop restaurant',
  '24×7 front desk',
]
const parkPoints = [
  'Hotel and restaurant',
  'Banquets, events and meetings',
  'Spacious reception and lobby',
  'Restaurant dining room',
]
const reasons = [
  ['Personalized hospitality', 'Attentive service that treats each visit as its own.'],
  [
    'Placed for pilgrimage',
    'Har Ki Pauri 4 km and Shantikunj Ashram 1 km, as listed in our brochures.',
  ],
  ['One standard of care', 'Two distinct properties under Revaantra SS Hospitality.'],
]

function Points({ items }: { items: string[] }) {
  return (
    <ul className="my-6 grid gap-3 text-[13px] sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <Check size={15} className="mt-0.5 shrink-0 text-gold" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function Location({ name }: { name: string }) {
  return (
    <p className="mb-6 flex items-center gap-2 text-xs text-muted">
      <MapPin size={14} className="text-gold" />
      {name}, Haridwar · Har Ki Pauri 4 km
    </p>
  )
}

export default function HotelsPage() {
  return (
    <main>
      <PageHero
        photo={finchEntry}
        crumb="Our hotels"
        kicker="A Revaantra collection"
        title={
          <>
            Discover <em>Our Hotels</em>
          </>
        }
        text="Two distinct hotel experiences, brought together by a shared commitment to thoughtful hospitality."
      />
      <section className={sectionPad}>
        <SectionHeading
          center
          kicker="Revaantra SS Hospitality"
          title={
            <>
              Two addresses, <em>two characters.</em>
            </>
          }
          text="Choose the home-like warmth of Hotel Finch Grand or the hotel and restaurant setting of Park Prime."
        />
      </section>

      {/* Finch Grand: split editorial layout */}
      <section
        className={`${sectionPad} grid items-center gap-10 bg-surface md:grid-cols-2 lg:gap-20`}
      >
        <Photo src={finchHero.src} alt={finchHero.alt} className="aspect-4/5" />
        <Reveal>
          <span className={eyebrow}>By Revaantra SS Hospitality</span>
          <h2 className={h2}>Hotel Finch Grand</h2>
          <p className={body}>
            Comfortable accommodation, personalized hospitality and a home-like stay for families,
            pilgrims and groups.
          </p>
          <Points items={finchPoints} />
          <Location name="Hotel Finch Grand" />
          <Link href="/hotels/finch-grand" className={button.dark}>
            Explore hotel <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </section>

      {/* Park Prime: full-bleed photograph with overlapping panel */}
      <section className="pb-10">
        <Photo
          src={parkHero.src}
          alt={parkHero.alt}
          className="aspect-4/3 md:aspect-21/9"
          sizes="100vw"
        />
        <Reveal className="relative mx-5 -mt-10 max-w-3xl border-t-2 border-gold bg-white p-6 shadow-xl sm:mx-8 md:-mt-20 md:mr-[6%] md:ml-auto md:p-10">
          <span className={eyebrow}>Hotel &amp; Restaurant</span>
          <h2 className={h2}>Park Prime</h2>
          <p className={body}>
            A distinctive hotel and restaurant destination with striking architecture and warm
            hospitality.
          </p>
          <Points items={parkPoints} />
          <Location name="Park Prime" />
          <Link href="/hotels/park-prime" className={button.dark}>
            Explore hotel <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </section>

      <section className={`${sectionPad} bg-ivory`}>
        <SectionHeading
          kicker="Why choose our hotels"
          title={
            <>
              Care you can <em>count on.</em>
            </>
          }
        />
        <div className="grid gap-8 md:grid-cols-3">
          {reasons.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.08} className="border-t border-gold pt-6">
              <h3 className="mb-3 text-2xl">{title}</h3>
              <p className={body}>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <EnquiryCTA
        photo={{
          src: '/images/finch-grand/photo-20-145.jpeg',
          alt: 'Rooftop restaurant lit up at night',
        }}
      />
    </main>
  )
}
