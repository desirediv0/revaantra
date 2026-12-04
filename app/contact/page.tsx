import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { EnquiryForm } from '@/components/enquiry-form'
import { Reveal } from '@/components/reveal'
import { finchAddress, finchContact, parkPrimeContact } from '@/lib/hotel-data'
import { body, eyebrow, h2, sectionPad, textLink } from '@/lib/styles'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Hotel Finch Grand or send a stay enquiry to Revaantra SS Hospitality in Haridwar.',
  openGraph: {
    title: 'Contact Revaantra SS Hospitality',
    description: 'Get in touch about your stay in Haridwar.',
  },
}

const links =
  'my-6 flex flex-col items-start gap-1 text-[13px] [&_a]:flex [&_a]:min-h-9 [&_a]:items-center [&_a]:gap-2 [&_a]:break-all [&_svg]:shrink-0 [&_svg]:text-gold'

export default function ContactPage() {
  const { phone, whatsApp, email } = parkPrimeContact
  return (
    <main>
      <section className="bg-surface px-5 pt-28 pb-10 sm:px-8 md:pt-36 lg:px-[max(6%,calc((100%-1260px)/2))]">
        <Breadcrumbs trail={[['Contact']]} />
        <span className={eyebrow}>We are here to help</span>
        <h1 className="my-4 text-5xl leading-tight md:text-7xl">
          Let&apos;s talk about
          <br />
          <em>your stay.</em>
        </h1>
        <p className={body}>
          Choose a property, then get in touch with the team or share your enquiry below.
        </p>
      </section>
      <section className={`${sectionPad} grid gap-10 md:grid-cols-2`}>
        <Reveal className="border-t border-gold pt-7">
          <span className={eyebrow}>By Revaantra SS Hospitality</span>
          <h2 className="mb-3 text-3xl">Hotel Finch Grand</h2>
          <p className={body}>
            Comfortable accommodation and warm, personalized hospitality in Haridwar.
          </p>
          <p className="mt-4 text-sm font-medium">{finchAddress}</p>
          <div className={links}>
            {finchContact.phones.map((number) => (
              <a href={`tel:+91${number}`} key={number}>
                <Phone size={15} />
                +91 {number}
              </a>
            ))}
            {finchContact.whatsApp.map((number) => (
              <a href={`https://wa.me/91${number}`} key={number} target="_blank" rel="noreferrer">
                <MessageCircle size={15} />
                WhatsApp +91 {number}
              </a>
            ))}
            <a href={`mailto:${finchContact.email}`}>
              <Mail size={15} />
              {finchContact.email}
            </a>
          </div>
          <Link className={textLink} href="/hotels/finch-grand">
            Visit Hotel Finch Grand <ArrowUpRight size={15} />
          </Link>
        </Reveal>
        <Reveal delay={0.08} className="border-t border-gold pt-7">
          <span className={eyebrow}>Hotel & Restaurant</span>
          <h2 className="mb-3 text-3xl">Park Prime</h2>
          <p className={body}>
            A distinctive hotel and restaurant destination by Revaantra SS Hospitality.
          </p>
          <div className={links}>
            {phone && (
              <a href={`tel:${phone}`}>
                <Phone size={15} />
                {phone}
              </a>
            )}
            {whatsApp && (
              <a href={`https://wa.me/91${whatsApp.replace(/\D/g, '').slice(-10)}`}>
                <MessageCircle size={15} />
                WhatsApp
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`}>
                <Mail size={15} />
                {email}
              </a>
            )}
            {!phone && !whatsApp && !email && (
              <p className="text-muted">
                Park Prime contact details are being confirmed and will be added here.
              </p>
            )}
          </div>
          <Link className={textLink} href="/hotels/park-prime">
            Visit Park Prime <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </section>
      <section
        className={`${sectionPad} grid gap-8 bg-surface lg:grid-cols-[0.7fr_1.3fr] lg:gap-20`}
      >
        <Reveal>
          <span className={eyebrow}>Your enquiry</span>
          <h2 className={h2}>
            Tell us about
            <br />
            <em>your plans.</em>
          </h2>
          <p className={body}>
            This website has no booking database. For Finch Grand, your details are prepared as a
            WhatsApp message for you to review and send.
          </p>
        </Reveal>
        <Reveal className="bg-white p-5 md:p-8">
          <EnquiryForm />
        </Reveal>
      </section>
      <section className={`${sectionPad} text-center`}>
        <span className={eyebrow}>In Haridwar</span>
        <h2 className={h2}>
          A city that welcomes
          <br />
          <em>every kind of journey.</em>
        </h2>
        <p className={`${body} mx-auto mb-5`}>
          See brochure distances and directions from each hotel&apos;s dedicated location section.
        </p>
        <Link className={textLink} href="/hotels/finch-grand#location">
          Explore hotel locations <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  )
}
