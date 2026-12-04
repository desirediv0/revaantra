import { ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { EnquiryCTA } from '@/components/enquiry-cta'
import { ScrollFx } from '@/components/home/scroll-fx'
import { Values } from '@/components/home/values'
import { HomeHero } from '@/components/home-hero'
import { HotelShowcase } from '@/components/hotel-showcase'
import { ImageGallery } from '@/components/image-gallery'
import { attractions, finchGallery, logo, parkGallery } from '@/lib/hotel-data'
import { body, button, cover, eyebrow, h2, heroKicker, sectionPad } from '@/lib/styles'

// each caption names its hotel so the two properties are never confused
const shot = (gallery: typeof finchGallery, hotel: string, id: string) => {
  const photo = gallery.find((item) => item.src.includes(`photo-${id}.`))!
  return { ...photo, label: `${hotel} · ${photo.label}` }
}
const finch = (id: string) => shot(finchGallery, 'Finch Grand', id)
const park = (id: string) => shot(parkGallery, 'Park Prime', id)
const gallery = [
  park('09-467'),
  finch('04-43'),
  finch('08-55'),
  park('11-589'),
  park('17-955'),
  finch('03-38'),
  park('14-772'),
  finch('10-61'),
  park('13-711'),
]

const destinations = ['Har Ki Pauri', 'Shantikunj Ashram', 'Rishikesh', 'Neelkanth Mahadev Temple']

export default function HomePage() {
  return (
    <ScrollFx>
      <HomeHero />

      <section
        id="welcome"
        className={`${sectionPad} grid items-center gap-10 bg-ivory md:grid-cols-2 lg:gap-24`}
      >
        <div data-clip className="relative aspect-4/5 overflow-hidden">
          <div data-parallax className="absolute inset-x-0 -inset-y-[10%]">
            <Image
              src="/images/finch-grand/photo-03-38.jpeg"
              alt="Reception entrance and guest lounge at Hotel Finch Grand"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={cover}
            />
          </div>
        </div>
        <div data-reveal>
          <Image
            src={logo}
            alt=""
            width={96}
            height={96}
            className="mb-7 size-20 rounded-full md:size-24"
          />
          <span className={eyebrow}>Welcome to Revaantra</span>
          <h2 className={h2}>
            Hospitality That <em>Feels Like Home</em>
          </h2>
          <p className={`${body} mb-8`}>
            Revaantra SS Hospitality brings together two stays in Haridwar, Hotel Finch Grand and
            Hotel Park Prime. Our approach is grounded in attentive service, thoughtful comfort and
            the belief that every guest deserves to feel at ease.
          </p>
          <div>
            <Link href="/about" className={button.dark}>
              Explore More <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <HotelShowcase />
      <Values />

      <section className="relative isolate flex min-h-[60svh] items-center overflow-hidden bg-charcoal px-5 py-12 text-white sm:px-8 lg:px-[max(6%,calc((100%-1260px)/2))]">
        <div data-parallax className="absolute inset-x-0 -inset-y-[10%] -z-20">
          <Image
            src="/images/finch-grand/photo-20-145.jpeg"
            alt="Rooftop restaurant at Hotel Finch Grand lit up at night"
            fill
            sizes="100vw"
            className={cover}
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/50 to-black/20" />
        <div data-reveal className="max-w-xl">
          <span className={heroKicker}>Experience our hospitality</span>
          <h2 className="my-5 text-4xl leading-tight md:text-6xl">
            A Stay Worth <em>Remembering</em>
          </h2>
          <p className="mb-8 text-sm leading-loose text-white/85">
            Evenings on the rooftop, a welcome at the desk and a quiet room to return to: the small
            things that stay with you.
          </p>
          <div>
            <Link href="/hotels" className={button.gold}>
              Explore Our Hotels <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div data-reveal className="mb-7 max-w-2xl">
          <span className={eyebrow}>Hotel experience gallery</span>
          <h2 className={h2}>
            Moments from <em>both our stays.</em>
          </h2>
        </div>
        <div className="max-md:[&>div>div:last-of-type]:col-span-2">
          <ImageGallery images={gallery} />
        </div>
      </section>

      <section className="bg-surface px-5 py-12 text-center md:py-18">
        <div data-reveal className="mx-auto max-w-4xl">
          <span className={eyebrow}>Our commitment</span>
          <h2 className="mb-8 text-4xl leading-tight md:text-6xl lg:text-7xl">
            More Than a Stay. <em>A Feeling of Belonging.</em>
          </h2>
          <span data-line className="mx-auto mb-8 block h-px w-32 bg-gold" />
          <p className="mx-auto max-w-2xl text-base leading-loose text-muted">
            At Revaantra SS Hospitality, we believe every guest deserves genuine care, comfort and a
            welcoming experience.
          </p>
        </div>
      </section>

      <section
        className={`${sectionPad} grid items-center gap-10 bg-ivory lg:grid-cols-2 lg:gap-20`}
      >
        <div data-reveal>
          <span className={eyebrow}>The destination</span>
          <h2 className={h2}>
            Discover the Spirit <em>of Haridwar</em>
          </h2>
          <p className={`${body} mb-7`}>
            Experience the spiritual charm and cultural beauty of Haridwar while enjoying a
            comfortable stay with Revaantra SS Hospitality.
          </p>
          <ul className="border-t border-border">
            {attractions
              .filter(([place]) => destinations.includes(place))
              .map(([place, distance]) => (
                <li
                  key={place}
                  className="flex items-center justify-between gap-4 border-b border-border py-4"
                >
                  <span className="flex items-center gap-3 font-serif text-lg">
                    <MapPin size={16} className="shrink-0 text-gold" />
                    {place}
                  </span>
                  <span className="shrink-0 text-xs text-muted">{distance}</span>
                </li>
              ))}
          </ul>
          <p className="mt-3 text-[11px] text-muted">Distances as listed in our hotel brochures.</p>
        </div>
        <div data-clip className="relative aspect-4/3 overflow-hidden lg:aspect-4/5">
          <Image
            src="/images/finch-grand/photo-01-6.jpeg"
            alt="Evening crowds along the Ganga ghats in Haridwar"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover brightness-170"
          />
        </div>
      </section>

      <EnquiryCTA
        photo={{
          src: '/images/park-prime/photo-25-1442.jpeg',
          alt: 'Hotel Park Prime and its lawn at dusk',
        }}
        kicker="Stay with us"
        title={
          <>
            Your Next Memorable Stay <em>Begins Here</em>
          </>
        }
        text="Explore our hotels and experience warm, personalized hospitality in Haridwar."
        primary={['Explore Our Hotels', '/hotels']}
        secondary={['Contact Us', '/contact']}
      />
    </ScrollFx>
  )
}
