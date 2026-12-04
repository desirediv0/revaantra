'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { finchAddress, finchContact, logo } from '@/lib/hotel-data'
import { intl } from '@/lib/site-config'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/hotels', label: 'Our Hotels' },
  { href: '/contact', label: 'Contact Us' },
]
const hotelLinks = [
  { href: '/hotels/finch-grand', label: 'Hotel Finch Grand' },
  { href: '/hotels/park-prime', label: 'Hotel Park Prime' },
]

const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

const underline =
  'relative py-2 text-[13px] tracking-wide after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gold after:transition-transform'
const underlineState = (active: boolean) =>
  active
    ? 'text-gold-rich after:scale-x-100'
    : 'after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100'

function HotelsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  const active = isActive(pathname, '/hotels')

  return (
    <div
      className="relative flex items-center gap-1"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <Link
        href="/hotels"
        aria-current={pathname === '/hotels' ? 'page' : undefined}
        className={`${underline} ${underlineState(active)}`}
      >
        Our Hotels
      </Link>
      <button
        type="button"
        aria-label="Show hotel pages"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="grid size-7 cursor-pointer place-items-center"
      >
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 w-64 -translate-x-1/2 pt-3"
          >
            <ul className="border-t-2 border-gold bg-white py-2 text-foreground shadow-xl">
              {hotelLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={`flex items-center justify-between gap-3 px-5 py-3.5 font-serif text-base transition-colors hover:bg-surface hover:text-gold-rich ${pathname === item.href ? 'bg-surface text-gold-rich' : ''}`}
                  >
                    {item.label}
                    <ArrowUpRight size={15} className="text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MobileMenu({ pathname, close }: { pathname: string; close: () => void }) {
  const [hotelsOpen, setHotelsOpen] = useState(isActive(pathname, '/hotels'))
  const row = 'flex items-center justify-between border-t border-border py-4 text-sm'

  return (
    <motion.nav
      aria-label="Mobile navigation"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.24 }}
      className="flex max-h-[calc(100svh-5rem)] flex-col overflow-y-auto bg-white px-5 text-foreground lg:hidden"
    >
      {links.map((item) => {
        const color = isActive(pathname, item.href) ? 'text-gold-rich' : ''
        if (item.href !== '/hotels')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className={`${row} shrink-0 ${color}`}
            >
              {item.label}
              <ArrowUpRight size={15} />
            </Link>
          )
        return (
          <div key={item.href} className="shrink-0 border-t border-border">
            <div className="flex items-center justify-between">
              <Link href={item.href} onClick={close} className={`flex-1 py-4 text-sm ${color}`}>
                {item.label}
              </Link>
              <button
                type="button"
                aria-label="Show hotel pages"
                aria-expanded={hotelsOpen}
                onClick={() => setHotelsOpen(!hotelsOpen)}
                className="grid size-11 cursor-pointer place-items-center"
              >
                <ChevronDown
                  size={18}
                  className={`transition-transform ${hotelsOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
            {hotelsOpen &&
              hotelLinks.map((hotel) => (
                <Link
                  key={hotel.href}
                  href={hotel.href}
                  onClick={close}
                  className={`block border-l border-gold py-3 pl-4 text-sm last:mb-3 ${pathname === hotel.href ? 'text-gold-rich' : 'text-muted'}`}
                >
                  {hotel.label}
                </Link>
              ))}
          </div>
        )
      })}
    </motion.nav>
  )
}

function Brand({ large = false }: { large?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Revaantra SS Hospitality home"
      className="flex shrink-0 items-center gap-3"
    >
      <Image
        src={logo}
        alt=""
        width={96}
        height={96}
        className={`rounded-full ${large ? 'size-20 md:size-24' : 'size-14 md:size-18'}`}
      />
      <span className="flex flex-col font-serif text-lg leading-tight font-semibold md:text-xl">
        Revaantra
        <span className="mt-1 font-sans text-[10px] tracking-[0.18em] uppercase">
          SS Hospitality
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // the contact page has no dark hero behind the bar
  const solid = scrolled || open || pathname === '/contact'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${solid ? 'border-gold/40 bg-white text-foreground shadow-sm' : 'border-transparent text-white'}`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-24 lg:px-12">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-10">
          {links.map((item) =>
            item.href === '/hotels' ? (
              <HotelsMenu key={item.href} pathname={pathname} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={`${underline} ${underlineState(isActive(pathname, item.href))}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Link
          href="/hotels"
          className="hidden items-center gap-2 border-b border-gold py-1.5 text-[11px] tracking-wider uppercase lg:flex"
        >
          Explore hotels <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      <AnimatePresence>
        {open && <MobileMenu pathname={pathname} close={() => setOpen(false)} />}
      </AnimatePresence>
    </header>
  )
}

const column =
  'flex min-w-0 flex-col items-start gap-1 text-xs [&_a]:py-2 [&_a]:break-all [&_a]:text-white/75 [&_a:hover]:text-gold'
const columnTitle = 'mb-2 text-[10px] font-semibold tracking-[0.16em] text-gold uppercase'

export function Footer() {
  return (
    <footer className="bg-charcoal px-5 pt-10 pb-36 text-white sm:px-8 md:pb-20 lg:px-[max(6%,calc((100%-1260px)/2))]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-8 lg:grid-cols-[1.6fr_0.7fr_0.8fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Brand large />
          <p className="mt-5 mb-4 max-w-xs text-xs leading-loose text-white/65">
            Thoughtful stays in Haridwar, shaped by professional hospitality and personal care.
          </p>
          <span className="block max-w-xs text-[10px] leading-loose tracking-wider text-gold">
            Professional Hospitality • Personalized Service • Memorable Experiences
          </span>
        </div>
        <div className={column}>
          <h3 className={columnTitle}>Company</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div className={column}>
          <h3 className={columnTitle}>Our Hotels</h3>
          {hotelLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/hotels">Explore All Hotels</Link>
        </div>
        <div className={`${column} col-span-2 sm:col-span-1`}>
          <h3 className={columnTitle}>Contact</h3>
          <span className="text-[11px] text-white/50">Hotel Finch Grand</span>
          {finchContact.phones.map((phone) => (
            <a key={phone} href={`tel:+${intl(phone)}`}>
              +91 {phone}
            </a>
          ))}
          {finchContact.whatsApp.map((phone) => (
            <a
              key={phone}
              href={`https://wa.me/${intl(phone)}?text=${encodeURIComponent('Hello, I would like to enquire about Hotel Finch Grand.')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp +91 {phone}
            </a>
          ))}
          <a href={`mailto:${finchContact.email}`}>{finchContact.email}</a>
          <span className="text-[11px] text-white/50">{finchAddress}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-white/15 pt-5 text-[10px] tracking-wider text-white/55 uppercase sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Revaantra SS Hospitality</span>
        <span>Haridwar, Uttarakhand</span>
      </div>
    </footer>
  )
}
