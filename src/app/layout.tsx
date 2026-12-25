import type { Metadata, Viewport } from 'next'
import { Archivo, Figtree, IBM_Plex_Mono } from 'next/font/google'
import type { ReactNode } from 'react'

import './globals.css'

// Its width axis lets a long name stay as tall as a short one (see --ea-first-stretch in Elias.tsx)
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: '400', variable: '--font-plex-mono' })

const title = 'Zeeshan Vahora | Developer and Founder of Stylinger'
const description =
  'Zeeshan Vahora builds websites and software for real businesses. Founder of Stylinger and Technical Officer at Limitless Productions, Vadodara.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' }
}

export const viewport: Viewport = { themeColor: '#f6f4f0' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' className={`${archivo.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
