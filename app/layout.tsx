import type { Metadata } from 'next'
import { Manrope, Inter } from 'next/font/google'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'East Valley Pool Guy — Weekly Pool Service · Fountain Hills, Phoenix & East Valley',
  description:
    'Friendly, reliable weekly pool service, one-time cleans, and equipment repair across Fountain Hills, Phoenix, and the East Valley. Call (480) 881-2682.',
  metadataBase: new URL('https://east-valley-pool-guy.aydenbuilds.com'),
  openGraph: {
    title: 'East Valley Pool Guy — Pool Service in Fountain Hills & Phoenix',
    description: 'Weekly pool service, one-time cleans, and equipment repair across the East Valley.',
    images: ['/og.jpg'],
    type: 'website',
  },
  icons: { icon: '/logo.png' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'East Valley Pool Guy',
  image: 'https://east-valley-pool-guy.aydenbuilds.com/logo.png',
  url: 'https://east-valley-pool-guy.aydenbuilds.com',
  telephone: '+14808812682',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Fountain Hills',
    addressRegion: 'AZ',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.611,
    longitude: -111.717,
  },
  areaServed: ['Fountain Hills', 'Phoenix', 'Scottsdale', 'Mesa', 'Gilbert', 'Chandler', 'Tempe', 'Apache Junction'],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.2',
    reviewCount: '5',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body className="antialiased">
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
