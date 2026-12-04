'use client'

import { motion, MotionConfig } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { logo, parkHero } from '@/lib/hotel-data'
import { rise, stagger, wordUp } from '@/lib/motion'
import { button, buttonRow, cover, hero, heroKicker, heroText } from '@/lib/styles'

const headline = 'Where Every Stay Becomes a Beautiful Experience'.split(' ')

export function HomeHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={`${hero} min-h-svh flex-col items-center justify-center`}>
        <div className="absolute inset-0 -z-20">
          <div data-hero-image className="absolute inset-0">
            <Image
              src={parkHero.src}
              alt={parkHero.alt}
              fill
              priority
              sizes="100vw"
              className={cover}
            />
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/70 via-black/45 to-black/75" />

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger(0.14, 0.2)}
          className="flex w-full max-w-5xl flex-col items-center px-5 pt-28 pb-24 text-center"
        >
          <motion.div variants={rise}>
            <Image
              src={logo}
              alt="Revaantra SS Hospitality"
              width={128}
              height={128}
              priority
              className="mb-5 size-20 rounded-full md:size-28 [@media(max-height:820px)]:size-16"
            />
          </motion.div>
          <motion.span variants={rise} className={heroKicker}>
            Revaantra SS Hospitality
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.6 }}
            className="mt-4 h-px w-24 bg-gold"
          />
          <motion.h1
            aria-label={headline.join(' ')}
            variants={stagger(0.08)}
            className="my-5 text-[2.6rem] leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl [@media(max-height:820px)]:lg:text-6xl"
          >
            {headline.map((word, i) => (
              <span key={i} aria-hidden="true">
                <span className="-mx-2 -mb-2 inline-block overflow-hidden px-2 pb-2 align-bottom">
                  <motion.span
                    variants={wordUp}
                    className={`inline-block pr-[0.04em] ${i >= 5 ? 'text-gold italic' : ''}`}
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </span>
            ))}
          </motion.h1>
          <motion.p variants={rise} className={heroText}>
            Discover thoughtfully designed stays, personalized hospitality and memorable experiences
            in Haridwar.
          </motion.p>
          <motion.div
            variants={rise}
            className={`${buttonRow} w-full max-w-56 justify-center sm:w-auto sm:max-w-none`}
          >
            <Link href="/hotels" className={button.gold}>
              Explore Our Hotels <ArrowUpRight size={16} />
            </Link>
            <Link href="/about" className={button.light}>
              Discover Our Story <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </motion.div>

        <a
          href="#welcome"
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.2em] whitespace-nowrap text-white/80 uppercase"
        >
          Scroll
          <ArrowDown size={16} className="text-gold motion-safe:animate-bounce" />
        </a>
      </section>
    </MotionConfig>
  )
}
