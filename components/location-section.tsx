import { ArrowUpRight, MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { attractions, finchMapUrl } from '@/lib/hotel-data'
import { body, eyebrow, h2, sectionPad, textLink } from '@/lib/styles'

export function LocationSection({ hotel = 'Haridwar' }: { hotel?: string }) {
  const query = encodeURIComponent(`${hotel}, Haridwar`)
  const mapUrl =
    hotel === 'Hotel Finch Grand'
      ? finchMapUrl
      : `https://www.google.com/maps/search/?api=1&query=${query}`
  return (
    <section
      id="location"
      className={`${sectionPad} grid items-center gap-10 bg-surface md:grid-cols-2 lg:gap-24`}
    >
      <div>
        <span className={eyebrow}>A city of many journeys</span>
        <h2 className={h2}>
          Close to what
          <br />
          <em>brings you here.</em>
        </h2>
        <p className={`${body} mb-4`}>
          Set out to Haridwar’s most-loved spiritual landmarks and regional destinations, with
          distances shared in the hotel brochure.
        </p>
        <a className={textLink} href={mapUrl} target="_blank" rel="noreferrer">
          Get directions <ArrowUpRight size={15} />
        </a>
      </div>
      <Reveal className="border-t border-border">
        {attractions.map(([place, distance]) => (
          <div
            key={place}
            className="flex min-h-14 items-center justify-between gap-4 border-b border-border py-2 text-[13px]"
          >
            <span className="flex items-center gap-2.5">
              <MapPin size={15} className="shrink-0 text-gold" />
              {place}
            </span>
            <span className="shrink-0 text-xs text-muted">{distance}</span>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
