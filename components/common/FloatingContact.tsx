'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { finchContact, parkPrimeContact } from '@/lib/hotel-data'
import { intl, siteConfig } from '@/lib/site-config'

function contactFor(pathname: string) {
  if (pathname.startsWith('/hotels/park-prime'))
    // never fall back to another hotel's number here
    return {
      name: 'Park Prime',
      phone: parkPrimeContact.phone,
      whatsApp: parkPrimeContact.whatsApp,
    }
  if (pathname.startsWith('/hotels/finch-grand'))
    return {
      name: 'Hotel Finch Grand',
      phone: finchContact.phones[0],
      whatsApp: finchContact.whatsApp[0],
    }
  return { name: 'Revaantra SS Hospitality', ...siteConfig }
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-7">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97s-.47-.15-.67.15-.77.97-.94 1.16-.35.22-.65.08c-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06s-.02-.46.13-.61c.13-.13.3-.35.45-.52s.2-.3.3-.5.05-.37-.03-.52-.67-1.61-.92-2.2c-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.21 3.07 2.1 3.2 5.08 4.49c.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41s.25-1.29.17-1.41-.27-.2-.57-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.89 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41" />
    </svg>
  )
}

const circle = 'grid size-13 place-items-center rounded-full shadow-lg md:size-14'

function Action({ tip, delay, children }: { tip: string; delay: number; children: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="group relative"
      animate={reduce ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.08 }}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 bg-charcoal px-3 py-1.5 text-xs whitespace-nowrap text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 md:block"
      >
        {tip}
      </span>
    </motion.div>
  )
}

export function FloatingContact() {
  const { name, phone, whatsApp } = contactFor(usePathname())
  const message = encodeURIComponent(`Hello, I would like to enquire about a stay at ${name}.`)

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {whatsApp && (
        <Action tip={`WhatsApp ${name}`} delay={0}>
          <a
            href={`https://wa.me/${intl(whatsApp)}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${name} on WhatsApp`}
            className={`${circle} bg-[#25d366] text-white`}
          >
            <WhatsAppIcon />
          </a>
        </Action>
      )}
      {phone && (
        <Action tip={`Call ${name}`} delay={0.4}>
          <a
            href={`tel:+${intl(phone)}`}
            aria-label={`Call ${name}`}
            className={`${circle} border border-gold bg-charcoal text-gold`}
          >
            <Phone size={22} />
          </a>
        </Action>
      )}
      {!phone && !whatsApp && (
        <Link
          href="#enquire"
          className="border border-gold bg-charcoal px-4 py-3 text-[11px] tracking-wider text-gold uppercase shadow-lg"
        >
          {name} number coming soon
        </Link>
      )}
    </div>
  )
}
