import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: {
    default: 'HealthTrackr - Your Personal Health Companion',
    template: '%s | HealthTrackr',
  },
  description:
    'Track your health journey with AI-powered insights. Monitor weight, sleep, mood, activity, nutrition, and hydration in one beautiful app.',
  keywords: [
    'health tracker',
    'fitness app',
    'weight tracking',
    'sleep tracking',
    'mood tracking',
    'wellness',
    'AI health',
    'nutrition',
    'hydration',
  ],
  authors: [{ name: 'HealthTrackr Team' }],
  creator: 'HealthTrackr',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://healthtrackr.app',
    siteName: 'HealthTrackr',
    title: 'HealthTrackr - Your Personal Health Companion',
    description:
      'Track your health journey with AI-powered insights. Monitor weight, sleep, mood, activity, nutrition, and hydration in one beautiful app.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HealthTrackr Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HealthTrackr - Your Personal Health Companion',
    description:
      'Track your health journey with AI-powered insights.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
