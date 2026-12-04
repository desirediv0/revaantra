import { ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { finchHero, parkHero } from '@/lib/hotel-data'
import { body, eyebrow, textLink, zoom } from '@/lib/styles'

const hotels = [
  {
    name: 'Hotel Finch Grand',
    eyebrow: 'By Revaantra SS Hospitality',
    description:
      'Comfortable accommodation, personalized hospitality and a welcoming home-like stay.',
    href: '/hotels/finch-grand',
    photo: finchHero,
  },
  {
    name: 'Park Prime',
    eyebrow: 'Hotel & Restaurant',
    description:
      'A distinctive hotel and restaurant experience with striking architecture and warm hospitality.',
    href: '/hotels/park-prime',
    photo: parkHero,
  },
]

export function HotelGrid() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {hotels.map((hotel) => (
        <Reveal key={hotel.href} className="min-w-0">
          <Link
            href={hotel.href}
            className="group relative block aspect-4/3 overflow-hidden bg-charcoal"
          >
            <Image
              src={hotel.photo.src}
              alt={hotel.photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={zoom}
            />
            <span className="absolute top-4 left-4 flex items-center gap-2 bg-white px-3 py-2 text-[10px] tracking-wider">
              <MapPin size={13} className="text-gold" /> Haridwar
            </span>
            <span
              aria-hidden="true"
              className="absolute right-4 bottom-4 grid size-10 place-items-center bg-white transition-colors group-hover:bg-gold"
            >
              <ArrowUpRight size={19} />
            </span>
          </Link>
          <div className="pt-6">
            <span className={eyebrow}>{hotel.eyebrow}</span>
            <h3 className="mb-2 text-3xl md:text-4xl">{hotel.name}</h3>
            <p className={`${body} mb-3`}>{hotel.description}</p>
            <Link className={textLink} href={hotel.href}>
              Explore hotel <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
