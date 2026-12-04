import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { caption, zoom } from '@/lib/styles'

type Props = { src: string; alt: string; label?: string; className?: string; sizes?: string }

/** Framed photograph with reveal and hover zoom. Size it through className. */
export function Photo({
  src,
  alt,
  label,
  className = 'aspect-4/3',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: Props) {
  return (
    <Reveal className={`group relative overflow-hidden bg-surface ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className={zoom} />
      {label && <span className={caption}>{label}</span>}
    </Reveal>
  )
}
