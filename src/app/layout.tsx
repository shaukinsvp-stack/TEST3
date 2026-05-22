import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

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

const siteUrl = 'https://svproaccounting.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SV Pro Accounting | Professional Accounting & Bookkeeping',
    template: '%s | SV Pro Accounting',
  },
  description: 'SV Pro Accounting provides expert bookkeeping, accounting, tax preparation, payroll, and financial advisory services to help your business thrive. CPA-certified. 500+ clients served.',
  keywords: ['accounting', 'bookkeeping', 'tax preparation', 'payroll', 'CPA', 'financial services', 'small business accounting'],
  authors: [{ name: 'SV Pro Accounting' }],
  creator: 'SV Pro Accounting',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'SV Pro Accounting',
    title: 'SV Pro Accounting | Professional Accounting & Bookkeeping',
    description: 'Expert bookkeeping, accounting, tax preparation, and payroll services. CPA-certified team. Free consultation available.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SV Pro Accounting' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SV Pro Accounting | Professional Accounting & Bookkeeping',
    description: 'Expert bookkeeping, accounting, tax prep, and payroll. CPA-certified. Free consultation.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: siteUrl },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  )
}
