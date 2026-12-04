import Image from 'next/image'
import { Photo } from '@/components/photo'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { parkGallery } from '@/lib/hotel-data'
import { body, cover, eyebrow, h2, sectionPad } from '@/lib/styles'

const pick = (id: string) => {
  const photo = parkGallery.find((item) => item.src.includes(`photo-${id}.`))!
  return { src: photo.src, alt: photo.alt }
}

export function ParkSections() {
  return (
    <>
      <section id="facilities" className="bg-charcoal px-5 py-10 text-center text-white sm:px-8">
        <h2 className="mb-5 text-2xl md:text-3xl">Stay, dine and gather.</h2>
        <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
          {['Rooms', 'Restaurant', 'Banquets', 'Party hall', 'Events', 'Meetings', 'Gym'].map(
            (item) => (
              <li key={item} className="border border-white/25 px-4 py-2 text-xs text-white/85">
                {item}
              </li>
            ),
          )}
        </ul>
      </section>
      <section id="rooms" className={`${sectionPad} bg-surface`}>
        <SectionHeading
          kicker="Hotel architecture"
          title={
            <>
              Distinctive by day,
              <br />
              <em>luminous by evening.</em>
            </>
          }
          text="A layered facade, a sheltered entrance and a lawn at the front give Park Prime its sense of arrival."
        />
        <div className="grid gap-3 md:grid-cols-12 md:gap-5">
          <Photo
            {...pick('25-1442')}
            label="Entrance and lawn"
            className="aspect-4/3 md:col-span-8 md:row-span-2 md:aspect-auto"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <Photo {...pick('03-129')} label="Entrance" className="aspect-4/3 md:col-span-4" />
          <Photo {...pick('05-251')} label="Frontage" className="aspect-4/3 md:col-span-4" />
        </div>
      </section>

      <section
        className={`${sectionPad} grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-0`}
      >
        <Photo {...pick('07-345')} className="aspect-video" />
        <Reveal className="relative bg-white lg:-ml-16 lg:border lg:border-gold/50 lg:p-10">
          <span className={eyebrow}>Reception</span>
          <h2 className={h2}>
            The first <em>welcome.</em>
          </h2>
          <p className={body}>
            A warm timber-lined reception desk opens onto a broad lobby with seating, with lifts to
            the guest floors.
          </p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-2 lg:mt-5 lg:gap-5">
          <Photo {...pick('08-406')} label="Lobby" />
          <Photo {...pick('09-467')} label="Reception hall" />
          <Photo {...pick('10-528')} label="Lift lobby" />
        </div>
      </section>

      <section className={`${sectionPad} bg-ivory`}>
        <SectionHeading
          center
          kicker="Rooms in pictures"
          title={
            <>
              Warm wood, <em>quiet corners.</em>
            </>
          }
          text="Room photographs from the property. Room categories, amenities and tariffs will be added once confirmed."
        />
        <div className="grid gap-3 md:grid-cols-2 md:gap-5">
          <Photo {...pick('17-955')} className="aspect-4/3 md:row-span-2 md:aspect-auto" />
          <Photo {...pick('15-833')} className="aspect-video" />
          <Photo {...pick('19-1076')} className="aspect-video" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:mt-5 md:grid-cols-4 md:gap-5">
          <Photo {...pick('23-1320')} />
          <Photo {...pick('20-1137')} />
          <Photo {...pick('22-1259')} />
          <Photo {...pick('24-1381')} />
        </div>
      </section>

      <section className="bg-charcoal text-white">
        <div className="relative min-h-[60svh]">
          <Image
            {...pick('11-589')}
            alt={pick('11-589').alt}
            fill
            sizes="100vw"
            className={cover}
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/20 to-transparent" />
          <Reveal className="absolute inset-x-5 bottom-6 sm:inset-x-8 lg:left-[6%]">
            <span className={eyebrow}>Hotel &amp; Restaurant</span>
            <h2 className="text-4xl md:text-6xl">
              Come to <em>the table.</em>
            </h2>
          </Reveal>
        </div>
        <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-8 lg:px-[6%] lg:pb-10">
          <Photo {...pick('12-650')} label="Buffet counter" className="aspect-video" />
          <Photo {...pick('13-711')} label="Served at the table" className="aspect-video" />
        </div>
      </section>
    </>
  )
}
