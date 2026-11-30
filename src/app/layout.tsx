import { RouteScroll } from '@/components/layout/RouteScroll'
import type { Metadata, Viewport } from 'next'

import { fontVariables } from '@/lib/fonts'
import { site } from '@/content/site'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    'fashion stylist',
    'asesora de imagen',
    'personal shopper',
    'direccion creativa',
    'styling con intencion',
    'your signature formula',
    'dajidress',
    site.name,
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: '/images/og.webp',
        width: 1200,
        height: 630,
        alt: `${site.name}, ${site.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ['/images/og.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  themeColor: '#e6d4ac',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html data-scroll-behavior="smooth" lang="es" className={fontVariables}>
      <body className="bg-surface text-fg min-h-dvh antialiased">
        <RouteScroll />
        {children}
        {/* Grano global. Va en una capa fija del tamano del viewport en lugar
            de sobre `<body>`: compositar un overlay de varios miles de pixeles
            de alto con `mix-blend-mode` cuesta memoria de GPU sin ganar nada. */}
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-100" />
      </body>
    </html>
  )
}
