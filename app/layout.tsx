import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Script from 'next/script'
import { SiteShell } from '@/components/layout/SiteShell'
import { siteConfig } from '@/content/site'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} - ${siteConfig.tagline} for Indian Businesses`,
  description:
    'The Automation Hub - full-stack development and AI automation for Indian startups and MSMEs. Custom web apps, dashboards, and workflow systems - based in India, priced in INR.',
  verification: {
    google: 'XcGqW3xEd0nM1sMQzGtVH6SzGLU4DK_MFMRAyjCDL1s',
  },
  icons: {
    icon: '/logo.webp',
  },
  openGraph: {
    siteName: siteConfig.name,
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
      </head>
      <body suppressHydrationWarning>
        <SiteShell>{children}</SiteShell>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-D08PWLVPS5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D08PWLVPS5');
          `}
        </Script>
      </body>
    </html>
  )
}
