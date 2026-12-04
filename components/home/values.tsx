'use client'

import { motion } from 'framer-motion'
import { BedDouble, ConciergeBell, HeartHandshake, Sparkles } from 'lucide-react'
import { eyebrow, h2, sectionPad } from '@/lib/styles'

const values = [
  {
    Icon: HeartHandshake,
    title: 'Personalized Service',
    text: 'Warm, attentive hospitality designed around every guest.',
  },
  {
    Icon: BedDouble,
    title: 'Comfortable Stays',
    text: 'Thoughtfully designed spaces for a relaxing experience.',
  },
  {
    Icon: Sparkles,
    title: 'Memorable Experiences',
    text: 'Every detail matters in creating memorable moments.',
  },
  {
    Icon: ConciergeBell,
    title: 'Professional Hospitality',
    text: 'A dedicated approach to guest comfort and satisfaction.',
  },
]

export function Values() {
  return (
    <section className={`${sectionPad} bg-surface`}>
      <div data-reveal className="mb-7 max-w-2xl">
        <span className={eyebrow}>Why choose Revaantra</span>
        <h2 className={h2}>
          The Art of <em>Thoughtful Hospitality</em>
        </h2>
      </div>
      <div data-reveal className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
        {values.map(({ Icon, title, text }, i) => (
          <div key={title} className="bg-surface">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="h-full border-t border-gold bg-surface p-7 hover:bg-white"
            >
              <div className="mb-8 flex items-center justify-between">
                <Icon size={30} strokeWidth={1.2} className="text-gold" />
                <span className="font-serif text-2xl text-gold">0{i + 1}</span>
              </div>
              <h3 className="mb-3 text-2xl">{title}</h3>
              <p className="text-[13px] leading-loose text-muted">{text}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
