import { ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { finchHero, finchReception, parkGallery, parkHero } from '@/lib/hotel-data'
import { body, button, eyebrow, h2, sectionPad, zoom } from '@/lib/styles'

const hotels = [
  {
    name: 'Hotel Finch Grand',
    text: 'Comfortable accommodation and personalized hospitality, with a rooftop restaurant and space for group stays.',
    href: '/hotels/finch-grand',
    photo: finchHero,
    detail: finchReception,
    flip: false,
  },
  {
    name: 'Hotel Park Prime',
    text: 'A hotel and restaurant destination with striking architecture, a spacious reception and warm hospitality.',
    href: '/hotels/park-prime',
    photo: parkHero,
    detail: parkGallery[5],
    flip: true,
  },
]

/** One asymmetric spread per hotel, equal in size and mirrored. */
export function HotelShowcase() {
  return (
    <section id="hotels" aria-labelledby="stays-title" className={sectionPad}>
      <div data-reveal className="mx-auto mb-8 max-w-2xl text-center">
        <span className={eyebrow}>Signature collection</span>
        <h2 id="stays-title" className={h2}>
          Discover Our <em>Signature Stays</em>
        </h2>
        <p className={`${body} mx-auto`}>
          Two distinctive destinations. One promise of exceptional hospitality.
        </p>
      </div>

      <div className="flex flex-col gap-10 lg:gap-18">
        {hotels.map((hotel, i) => (
          <article key={hotel.href} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-0">
            <div
              className={`relative lg:col-span-8 lg:row-start-1 ${hotel.flip ? 'lg:col-start-5' : 'lg:col-start-1'}`}
            >
              <Link
                data-clip
                href={hotel.href}
                aria-label={`Explore ${hotel.name}`}
                className="group relative block aspect-4/3 overflow-hidden"
              >
                <Image
                  src={hotel.photo.src}
                  alt={hotel.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className={zoom}
                />
              </Link>
              <div
                className={`absolute -bottom-12 hidden aspect-4/3 w-2/5 border-8 border-white xl:block ${hotel.flip ? 'right-6' : 'left-6'}`}
              >
                <Image
                  src={hotel.detail.src}
                  alt={hotel.detail.alt}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              data-slide={hotel.flip ? 'left' : 'right'}
              className={`relative z-10 lg:col-span-5 lg:row-start-1 lg:border-t-2 lg:border-gold lg:bg-surface lg:p-10 ${hotel.flip ? 'lg:col-start-1' : 'lg:col-start-8'}`}
            >
              <span className="mb-4 block font-serif text-5xl text-gold">0{i + 1}</span>
              <h3 className="mb-3 text-4xl md:text-5xl">{hotel.name}</h3>
              <p className="mb-4 flex items-center gap-2 text-xs tracking-wider text-muted uppercase">
                <MapPin size={14} className="text-gold" /> Haridwar
              </p>
              <p className={`${body} mb-7`}>{hotel.text}</p>
              <Link href={hotel.href} className={button.dark}>
                Explore Hotel <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
