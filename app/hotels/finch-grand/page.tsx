import type { Metadata } from 'next'
import { FinchGrandPage } from '@/components/hotel-detail'

export const metadata: Metadata = {
  title: 'Hotel Finch Grand, Haridwar',
  description:
    'A comfortable, welcoming stay in Haridwar with personalized hospitality, thoughtful amenities and group accommodation at Hotel Finch Grand.',
  openGraph: {
    title: 'Hotel Finch Grand, Haridwar',
    description: 'Your comfortable stay in the heart of Haridwar.',
  },
}

export default function Page() {
  return <FinchGrandPage />
}
