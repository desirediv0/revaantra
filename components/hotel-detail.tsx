import { ArrowDown, ArrowUpRight, Check, Mail, Phone, Utensils } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { EnquiryForm } from '@/components/enquiry-form'
import { ParkSections } from '@/components/hotels/park-sections'
import { ImageGallery } from '@/components/image-gallery'
import { LocationSection } from '@/components/location-section'
import { ParallaxImage } from '@/components/parallax-image'
import { Photo } from '@/components/photo'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import {
  finchAddress,
  finchContact,
  finchGallery,
  finchHero,
  parkGallery,
  parkHero,
} from '@/lib/hotel-data'
import {
  body,
  button,
  buttonRow,
  cover,
  eyebrow,
  h2,
  hero,
  heroKicker,
  heroShade,
  heroText,
  heroTitle,
  sectionPad,
  textLink,
} from '@/lib/styles'

const amenities = [
  'King Size Bed',
  'Additional Bed Facility',
  'Smart TV',
  'Air Conditioner',
  'High-Speed Wi-Fi',
  'Tea/Coffee Maker',
  'Centralized Hot Water',
]
const food = [
  'North Indian',
  'South Indian',
  'Gujarati meals',
  'Home-style food',
  'Jain food',
  'Group buffet',
  'Special requests',
  'Group meals',
  'Buffet MAP/CP',
]
const foodPhotos = [
  ['08-101', 'Dal and rice'],
  ['08-100', 'Sev tameta curry'],
  ['08-99', 'Paneer curry'],
  ['08-102', 'Puri with aamras'],
]
function ListPanel({ title, items, note }: { title: string; items: string[]; note?: string }) {
  return (
    <div className="border-t border-gold bg-surface p-5 md:p-8">
      <h3 className="mb-1.5 text-2xl">{title}</h3>
      {note && <p className="text-xs text-muted">{note}</p>}
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-[13px] text-muted">
            <Check size={15} className="mt-0.5 shrink-0 text-gold" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ContactBand({ hotelName, isFinch }: { hotelName: string; isFinch: boolean }) {
  const message = encodeURIComponent(`Hello, I would like to enquire about ${hotelName}.`)
  return (
    <section
      id="enquire"
      className={`${sectionPad} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
    >
      <Reveal>
        <span className={eyebrow}>A stay worth looking forward to</span>
        <h2 className={h2}>
          Let&apos;s plan
          <br />
          <em>your visit.</em>
        </h2>
        <p className={body}>
          {isFinch
            ? 'Speak with the Finch Grand team about your stay, family visit or group booking.'
            : 'Contact and enquiry details for Park Prime are being prepared. Share a message using the form when the hotel’s channel is configured.'}
        </p>
        {isFinch && <p className="mt-5 text-sm font-medium">{finchAddress}</p>}
        {isFinch && (
          <div className="mt-6 flex flex-col items-start gap-1 text-sm [&_a]:flex [&_a]:min-h-9 [&_a]:items-center [&_a]:gap-2 [&_svg]:text-gold">
            {finchContact.phones.map((phone) => (
              <a key={phone} href={`tel:+91${phone}`}>
                <Phone size={15} />
                +91 {phone}
              </a>
            ))}
            <a href={`mailto:${finchContact.email}`}>
              <Mail size={15} />
              {finchContact.email}
            </a>
            {finchContact.whatsApp.map((phone) => (
              <a
                key={phone}
                href={`https://wa.me/91${phone}?text=${message}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp +91 {phone} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        )}
      </Reveal>
      <Reveal className="bg-surface p-5 md:p-8">
        <p className={eyebrow}>Make an enquiry</p>
        <EnquiryForm defaultHotel={hotelName} />
      </Reveal>
    </section>
  )
}

function FinchSections() {
  return (
    <>
      <section id="rooms" className={sectionPad}>
        <SectionHeading
          kicker="Our rooms"
          title={
            <>
              Bright rooms,
              <br />
              <em>made for rest.</em>
            </>
          }
        />
        <div className="grid gap-3 md:grid-cols-5 md:gap-5">
          <Photo
            src="/images/finch-grand/photo-12-67.jpeg"
            alt="Guest room with a king size bed"
            label="King size bed"
            className="aspect-4/3 md:col-span-3 md:row-span-2 md:aspect-auto"
          />
          <Photo
            src="/images/finch-grand/photo-23-152.jpeg"
            alt="Guest room with a window and armchair"
            label="Window room"
            className="aspect-4/3 md:col-span-2"
          />
          <Photo
            src="/images/finch-grand/photo-28-167.jpeg"
            alt="Smart TV with a table and two chairs"
            label="Smart TV and seating"
            className="aspect-4/3 md:col-span-2"
          />
        </div>
      </section>
      <section className={`${sectionPad} bg-surface`}>
        <div className="mb-7">
          <span className={eyebrow}>Rest well, feel at home</span>
          <h2 className={h2}>
            Considered comfort.
            <br />
            <em>Everyday ease.</em>
          </h2>
        </div>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-20">
          <div className="relative aspect-4/3 overflow-hidden">
            <Image
              src="/images/finch-grand/photo-08-55.jpeg"
              alt="Bright guest room with king bed and a large window"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={cover}
            />
          </div>
          <div className="border-t border-border">
            {amenities.map((item, i) => (
              <Reveal
                key={item}
                delay={i * 0.035}
                className="grid min-h-14 grid-cols-[40px_1fr_16px] items-center gap-3 border-b border-border"
              >
                <span className="text-[11px] tracking-widest text-gold">0{i + 1}</span>
                <span className="text-sm font-medium">{item}</span>
                <Check size={16} className="text-gold" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className={sectionPad}>
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <span className={eyebrow}>Room for everyone</span>
          <h2 className={h2}>
            Stay together.
            <br />
            <em>Feel well looked after.</em>
          </h2>
          <p className={`${body} mx-auto`}>
            With 35 rooms and experience welcoming groups, Finch Grand is equipped for visits that
            bring people together.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 md:gap-10">
          <ListPanel
            title="Group stays"
            note="For small and large groups"
            items={[
              'Corporate stays',
              'Tour groups',
              'Char Dham Yatra',
              'Student groups',
              'Family functions',
              'Pilgrimage groups',
            ]}
          />
          <ListPanel
            title="Group facilities"
            items={[
              'Group kitchen space',
              'Restaurant',
              'Rooftop dining',
              'Early check-in (subject to availability)',
              'Bus and car parking',
            ]}
          />
        </div>
      </section>
      <section
        className={`${sectionPad} grid items-center gap-10 bg-ivory md:grid-cols-2 lg:gap-24`}
      >
        <Reveal>
          <span className={eyebrow}>Group dining and kitchen</span>
          <h2 className={h2}>
            Meals for the <em>whole group.</em>
          </h2>
          <p className={body}>
            Group kitchen space, restaurant and rooftop seating let travelling parties dine
            together, with group buffet, group meals and Buffet MAP/CP options.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-3">
          <Photo
            src="/images/finch-grand/photo-06-49.jpeg"
            alt="Group dinner at the rooftop restaurant"
            className="aspect-3/4"
          />
          <Photo
            src="/images/finch-grand/photo-07-52.jpeg"
            alt="Group gathering on the rooftop"
            className="mt-8 aspect-3/4"
          />
        </div>
      </section>
      <section className="grid bg-charcoal text-white lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-72 sm:min-h-96 lg:min-h-145">
          <Image
            src="/images/finch-grand/photo-04-43.jpeg"
            alt="Rooftop dining terrace at Hotel Finch Grand"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className={cover}
          />
        </div>
        <Reveal className="flex flex-col items-start justify-center px-5 py-10 sm:px-10 lg:px-16">
          <Utensils size={22} className="mb-6 text-gold" />
          <span className={eyebrow}>Gather around the table</span>
          <h2 className={h2}>
            Fresh, hygienic
            <br />
            <em>& home-style.</em>
          </h2>
          <p className="mb-6 max-w-md text-sm leading-loose text-white/70">
            Enjoy a welcoming dining experience, with food choices for families, groups and special
            requests.
          </p>
          <div className="flex flex-wrap gap-2">
            {food.map((item) => (
              <span
                key={item}
                className="border border-white/25 px-3 py-2 text-[11px] text-white/85"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </section>
      <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {foodPhotos.map(([id, alt]) => (
          <div key={id} className="relative aspect-4/3 overflow-hidden">
            <Image
              src={`/images/finch-grand/photo-${id}.jpeg`}
              alt={alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className={cover}
            />
          </div>
        ))}
      </div>
      <section id="celebrations" className={`${sectionPad} grid gap-8 md:grid-cols-2 lg:gap-20`}>
        <Reveal>
          <span className={eyebrow}>Celebrate with us</span>
          <h2 className={h2}>
            Small moments,
            <br />
            <em>shared together.</em>
          </h2>
          <p className={body}>
            Plan your celebration at Finch Grand. Speak with the team about a package that suits
            your gathering.
          </p>
        </Reveal>
        <ListPanel
          title="Celebrations and events"
          items={[
            'Birthday parties',
            'Kitty parties on the rooftop',
            'Small events and gatherings',
            'Custom packages available',
          ]}
        />
      </section>
      <section
        id="partners"
        className={`${sectionPad} grid gap-8 bg-ivory md:grid-cols-2 lg:gap-20`}
      >
        <Reveal>
          <span className={eyebrow}>For travel partners</span>
          <h2 className={h2}>
            Why partner <em>with us.</em>
          </h2>
          <p className={body}>Reliable service. Faster confirmations.</p>
        </Reveal>
        <ListPanel
          title="Partner with Finch Grand"
          items={[
            'Trusted B2B hospitality partner in Haridwar',
            'Professionally managed by Revaantra SS Hospitality',
            'Personalized hospitality',
            'Safe, comfortable and family-friendly stay',
            'Operational from March 2026',
            '24×7 front desk',
          ]}
        />
      </section>
      <section
        className={`${sectionPad} flex flex-col items-start justify-between gap-8 bg-surface md:flex-row md:items-center`}
      >
        <div>
          <span className={eyebrow}>Care in the details</span>
          <h2 className="text-3xl leading-snug md:text-4xl">
            Cleanliness is our commitment.
            <br />
            <em>Comfort is our promise.</em>
          </h2>
        </div>
        <div className="grid w-full gap-4 text-[13px] text-muted sm:grid-cols-2 md:w-auto">
          {['Daily housekeeping', 'Clean water', 'Experienced staff', '24×7 front desk'].map(
            (item) => (
              <span key={item} className="before:mr-2 before:text-gold before:content-['—']">
                {item}
              </span>
            ),
          )}
        </div>
      </section>
    </>
  )
}

function HotelLayout({ isFinch }: { isFinch: boolean }) {
  const name = isFinch ? 'Hotel Finch Grand' : 'Park Prime'
  const photo = isFinch ? finchHero : parkHero
  return (
    <main>
      <section className={`${hero} min-h-svh flex-col`}>
        <ParallaxImage src={photo.src} alt={photo.alt} />
        <div className={heroShade} />
        <div className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col items-start justify-center px-5 pt-28 pb-10 sm:px-8">
          <Breadcrumbs trail={[['Our hotels', '/hotels'], [name]]} />
          <span className={heroKicker}>
            {isFinch
              ? 'By Revaantra SS Hospitality · Haridwar'
              : 'Hotel & Restaurant · By Revaantra SS Hospitality'}
          </span>
          <h1 className={`${heroTitle} max-w-4xl`}>
            {isFinch ? (
              <>
                Your comfortable stay in the <em>heart of Haridwar.</em>
              </>
            ) : (
              <>
                An elevated stay <em>experience in Haridwar.</em>
              </>
            )}
          </h1>
          <p className={heroText}>
            {isFinch
              ? 'Experience warm and personalized hospitality. Comfortable accommodation and thoughtful amenities make room for memorable moments with your family.'
              : 'Discover Park Prime, a distinctive hotel and restaurant destination by Revaantra SS Hospitality.'}
          </p>
          <div className={`${buttonRow} w-full max-w-xs sm:max-w-none`}>
            <a className={button.gold} href="#enquire">
              Enquire now <ArrowUpRight size={16} />
            </a>
            <a className={button.light} href="#rooms">
              Explore {isFinch ? 'rooms' : 'the hotel'} <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="mx-5 flex justify-between gap-4 border-t border-white/25 py-5 pr-20 text-[10px] tracking-widest text-white/80 uppercase sm:mx-8 sm:pr-20">
          <span>{name}</span>
          <span>Haridwar, Uttarakhand</span>
        </div>
      </section>
      <section
        id="about-hotel"
        className={`${sectionPad} grid items-center gap-10 md:grid-cols-2 lg:gap-24`}
      >
        <Reveal>
          {!isFinch && (
            <Image
              src="/images/park-prime/photo-01-7.jpeg"
              alt="Park Prime Hotel & Restaurant by Revaantra SS Hospitality"
              width={420}
              height={210}
              className="mb-7 h-auto w-full max-w-md"
            />
          )}
          <span className={eyebrow}>
            {isFinch ? 'A thoughtful place to stay' : 'A hotel and restaurant'}
          </span>
          <h2 className={h2}>
            {isFinch ? (
              <>
                Comfort, with
                <br />
                <em>a personal touch.</em>
              </>
            ) : (
              <>
                A distinct address
                <br />
                <em>in Haridwar.</em>
              </>
            )}
          </h2>
          <p className={`${body} mb-5`}>
            {isFinch
              ? 'Professionally managed by Revaantra SS Hospitality Group, Hotel Finch Grand opened in March 2026 with a simple promise: welcoming hospitality, dependable service and a comfortable place to return to after a day in Haridwar. A dedicated team is available around the clock.'
              : 'Park Prime brings together hotel and restaurant under one distinctive name. Part of the Revaantra SS Hospitality portfolio, its visual character and Haridwar setting make a memorable first impression.'}
          </p>
          <Link className={textLink} href="/about">
            The Revaantra approach <ArrowUpRight size={15} />
          </Link>
        </Reveal>
        <Reveal className="relative aspect-4/3 overflow-hidden">
          <Image
            src={
              isFinch
                ? '/images/finch-grand/photo-03-38.jpeg'
                : '/images/park-prime/photo-03-129.jpeg'
            }
            alt={
              isFinch
                ? 'The welcoming reception and lounge at Hotel Finch Grand'
                : 'Park Prime Hotel exterior'
            }
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={cover}
          />
        </Reveal>
      </section>
      {isFinch ? <FinchSections /> : <ParkSections />}
      <section id="gallery" className={sectionPad}>
        <div className="mb-7">
          <span className={eyebrow}>A closer look</span>
          <h2 className={h2}>
            {isFinch ? (
              <>
                A stay in <em>pictures.</em>
              </>
            ) : (
              <>
                The Park Prime <em>collection.</em>
              </>
            )}
          </h2>
        </div>
        <ImageGallery images={isFinch ? finchGallery : parkGallery} />
      </section>
      <LocationSection hotel={name} />
      <ContactBand hotelName={name} isFinch={isFinch} />
      <nav
        aria-label="Other hotels"
        className="flex flex-col items-center gap-3 border-t border-border bg-surface px-5 py-7 text-center sm:flex-row sm:justify-center sm:gap-10"
      >
        <Link className={textLink} href={isFinch ? '/hotels/park-prime' : '/hotels/finch-grand'}>
          Visit {isFinch ? 'Hotel Park Prime' : 'Hotel Finch Grand'} <ArrowUpRight size={15} />
        </Link>
        <Link className={textLink} href="/hotels">
          Explore All Hotels <ArrowUpRight size={15} />
        </Link>
      </nav>
    </main>
  )
}

export function FinchGrandPage() {
  return <HotelLayout isFinch />
}

export function ParkPrimePage() {
  return <HotelLayout isFinch={false} />
}
