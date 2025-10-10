import type React from 'react'
import type { Metadata } from 'next'

import { Suspense } from 'react'
import './globals.css'

import { CookieConsent } from '@/components/cookie-consent'

import { Playfair_Display, Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Esclavitud Mariana - San Luis María de Montfort',
  description:
    'Descubre la Perfecta Devoción a la Santísima Virgen María según San Luis María de Montfort',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/logo_sin_texto.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo_cuadrado.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/logo_cuadrado.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${inter.variable} ${playfair.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          {children}
          <CookieConsent />
        </Suspense>
      </body>
    </html>
  )
}
