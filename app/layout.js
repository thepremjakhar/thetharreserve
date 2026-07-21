import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1C1814',
}

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const metadata = {
  title: 'The Thar Reserve — Single-Origin Bajra from Rajasthan',
  description: 'Desert-raised, stone-milled pearl millet from the oldest growing lands in Hanumangarh, Rajasthan. Founded by Prem Kumar. Harvested once each winter.',
  keywords: 'Thar Reserve, Bajra, Pearl Millet, Rajasthan, Hanumangarh, Single Origin, Stone Milled, Premium Millet, Indian Heritage Grain, Prem Kumar, Dryland Farming',
  openGraph: {
    title: 'The Thar Reserve — Single-Origin Bajra from Rajasthan',
    description: 'Harvested once each winter. Stone-milled to order. Traceable to a single field in the Thar Desert.',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/desert_dunes.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Thar Reserve',
    description: 'Desert Raised. Exceptionally Refined.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        {/* Favicon: Bajra grain emoji */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌾</text></svg>" />
        <meta name="theme-color" content="#1C1814" />
      </head>
      <body
        className="bg-[#FCFBF8] text-[#1B1A18] antialiased relative overflow-x-hidden"
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >
        {/* Film grain texture overlay — subtle, premium */}
        <div
          className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.022] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '240px 240px',
          }}
        />
        {children}
      </body>
    </html>
  )
}
