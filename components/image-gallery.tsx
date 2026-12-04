'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/reveal'
import { caption, zoom } from '@/lib/styles'

type Item = { src: string; alt: string; label: string }

// repeats every five photos; each row stretches to the full width
const tiles = [
  'h-64 basis-full sm:h-[170px] md:basis-[46%] lg:h-[240px]',
  'basis-[40%] md:basis-[30%]',
  'basis-[40%] md:basis-[18%]',
  'basis-[40%] md:basis-[22%]',
  'basis-[40%] md:basis-[34%]',
]
const control =
  'grid size-11 cursor-pointer place-items-center border border-white/30 text-white hover:border-gold hover:text-gold'

export function ImageGallery({ images }: { images: Item[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + images.length) % images.length))

  // the native dialog supplies focus trapping and Escape
  useEffect(() => {
    if (open === null) return
    if (!dialog.current?.open) dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="flex flex-wrap gap-2 md:gap-3.5">
        {images.map((image, index) => (
          <Reveal
            key={image.src}
            className={`group relative grow overflow-hidden bg-surface ${index % 5 ? 'h-[130px] sm:h-[170px] lg:h-[240px]' : ''} ${tiles[index % 5]}`}
          >
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Enlarge photo: ${image.label}`}
              className="absolute inset-0 cursor-zoom-in"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={zoom}
              />
              <span className={`${caption} text-left`}>{image.label}</span>
            </button>
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <dialog
          ref={dialog}
          aria-label="Photo viewer"
          onClose={() => setOpen(null)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') step(-1)
            if (e.key === 'ArrowRight') step(1)
          }}
          className="fixed inset-0 m-0 flex size-full max-h-none max-w-none flex-col items-center justify-center gap-4 bg-black/95 p-4"
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className={`${control} self-end`}
          >
            <X size={20} />
          </button>
          <div className="relative w-full flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={images[open].src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={images[open].src}
                  alt={images[open].alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-5 text-xs tracking-wider text-white uppercase">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={control}
            >
              <ChevronLeft size={20} />
            </button>
            <span>
              {images[open].label} · {open + 1}/{images.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={control}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </dialog>
      )}
    </>
  )
}
