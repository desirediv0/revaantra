import { Analytics } from '@vercel/analytics/next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { FloatingContact } from '@/components/common/FloatingContact'
import { Footer, Navbar } from '@/components/site-chrome'
import './globals.css'
import { logo } from '@/lib/hotel-data'

const displayFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})
const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Revaantra SS Hospitality | Stays in Haridwar',
    template: '%s | Revaantra SS Hospitality',
  },
  description:
    'Thoughtful stays in Haridwar by Revaantra SS Hospitality. Discover Hotel Finch Grand and Park Prime.',
  applicationName: 'Revaantra SS Hospitality',
  openGraph: {
    type: 'website',
    title: 'Revaantra SS Hospitality',
    description:
      'Thoughtful stays in Haridwar. Professional hospitality, personalized service, memorable experiences.',
    images: [logo],
  },
}

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${displayFont.variable} ${bodyFont.variable} font-sans antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <FloatingContact />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
