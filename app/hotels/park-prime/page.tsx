import type { Metadata } from 'next'
import { ParkPrimePage } from '@/components/hotel-detail'

export const metadata: Metadata = {
  title: 'Park Prime Hotel & Restaurant',
  description:
    'Discover Park Prime, a distinctive hotel and restaurant destination in Haridwar by Revaantra SS Hospitality.',
  openGraph: {
    title: 'Park Prime Hotel & Restaurant',
    description: 'An elevated stay experience in Haridwar.',
  },
}

export default function Page() {
  return <ParkPrimePage />
}
