import type { ReactNode } from 'react'
import { body, eyebrow, h2 } from '@/lib/styles'

type Props = { kicker: string; title: ReactNode; text?: string; center?: boolean }

export function SectionHeading({ kicker, title, text, center }: Props) {
  return (
    <div className={`mb-7 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className={eyebrow}>{kicker}</span>
      <h2 className={h2}>{title}</h2>
      {text && <p className={`${body} ${center ? 'mx-auto' : ''}`}>{text}</p>}
    </div>
  )
}
