'use client'

import { ArrowUpRight } from 'lucide-react'
import { type FormEvent, useEffect, useState } from 'react'
import { finchContact, parkPrimeContact } from '@/lib/hotel-data'
import { button } from '@/lib/styles'

const label = 'flex min-w-0 flex-col gap-1.5 text-[10px] tracking-wider text-muted uppercase'
// 16px text on small screens stops iOS from zooming into the field
const field =
  'min-h-11 w-full min-w-0 border border-border bg-white px-3 py-2 text-base tracking-normal text-foreground normal-case md:text-xs'

const fields = [
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['hotel', 'Hotel'],
  ['checkin', 'Check-in'],
  ['checkout', 'Check-out'],
  ['guests', 'Guests'],
  ['message', 'Message'],
]

export function EnquiryForm({ defaultHotel = 'Hotel Finch Grand' }: { defaultHotel?: string }) {
  const [hotel, setHotel] = useState(
    defaultHotel === 'Park Prime' ? 'Hotel Park Prime' : defaultHotel,
  )
  const [notice, setNotice] = useState('')
  const [today, setToday] = useState('')
  const [checkin, setCheckin] = useState('')

  // set on the client so a static build does not freeze the date
  useEffect(() => setToday(new Date().toLocaleDateString('en-CA')), [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const from = String(formData.get('checkin') ?? '')
    const until = String(formData.get('checkout') ?? '')
    if (from && until && until <= from) {
      setNotice('Check-out must be after check-in.')
      return
    }
    const summary = fields
      .map(([key, title]) => `${title}: ${formData.get(key) || 'Not specified'}`)
      .join('\n')
    const destination =
      hotel === 'Hotel Finch Grand' ? finchContact.whatsApp[0] : parkPrimeContact.whatsApp
    if (!destination) {
      setNotice(
        'Park Prime contact routing has not been published yet. Please check back soon; no enquiry has been sent.',
      )
      return
    }
    const number = `91${destination.replace(/\D/g, '').slice(-10)}`
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(`Hotel enquiry\n${summary}`)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setNotice('Your enquiry is ready in WhatsApp. Review it there to send it to the hotel.')
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input
            className={field}
            name="name"
            autoComplete="name"
            required
            placeholder="Full name"
          />
        </label>
        <label className={label}>
          Phone number
          <input
            className={field}
            name="phone"
            type="tel"
            pattern="\+?[0-9 \-]{10,15}"
            title="Enter a 10 to 15 digit phone number"
            autoComplete="tel"
            required
            placeholder="Your number"
          />
        </label>
        <label className={label}>
          Hotel
          <select
            className={field}
            name="hotel"
            value={hotel}
            onChange={(event) => setHotel(event.target.value)}
          >
            <option>Hotel Finch Grand</option>
            <option>Hotel Park Prime</option>
          </select>
        </label>
        <label className={label}>
          Guests
          <input className={field} name="guests" type="number" min="1" defaultValue="2" />
        </label>
        <label className={label}>
          Check-in
          <input
            className={field}
            name="checkin"
            type="date"
            min={today}
            onChange={(event) => setCheckin(event.target.value)}
          />
        </label>
        <label className={label}>
          Check-out
          <input className={field} name="checkout" type="date" min={checkin || today} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Message
          <textarea
            className={`${field} min-h-24 resize-y`}
            name="message"
            rows={3}
            placeholder="Tell us a little about your stay"
          />
        </label>
      </div>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button className={`${button.dark} w-full sm:w-auto sm:shrink-0`} type="submit">
          {hotel === 'Hotel Park Prime' && !parkPrimeContact.whatsApp
            ? 'Enquiry channel pending'
            : 'Prepare enquiry'}{' '}
          <ArrowUpRight size={16} />
        </button>
        <p className="max-w-xs text-[11px] text-muted">
          Opens WhatsApp with your enquiry details. Nothing is stored on this website.
        </p>
      </div>
      {notice && (
        <p className="text-xs" role="status">
          {notice}
        </p>
      )}
    </form>
  )
}
