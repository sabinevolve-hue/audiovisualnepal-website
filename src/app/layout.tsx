import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { DEFAULT_SEO, SITE } from '@/lib/constants'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import LeadAttribution from '@/components/analytics/LeadAttribution'
import { PageTransition } from '@/components/ui/PageTransition'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_SEO.defaultTitle,
    template: DEFAULT_SEO.titleTemplate,
  },
  description: DEFAULT_SEO.description,
  keywords: [...DEFAULT_SEO.keywords],
  authors: [{ name: 'AudioVisual Nepal', url: SITE.url }],
  creator: 'AudioVisual Nepal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.url,
    siteName: SITE.name,
    title: DEFAULT_SEO.defaultTitle,
    description: DEFAULT_SEO.description,
    images: [{ url: '/images/heroes/corporate-hero.webp', width: 1376, height: 768, alt: 'AudioVisual Nepal — professional AV solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SEO.defaultTitle,
    description: DEFAULT_SEO.description,
    images: ['/images/heroes/corporate-hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' },
  },
  // Google Search Console ownership (URL-prefix property https://www.audiovisualnepal.com/).
  // Do not remove — Search Console drops verification if this tag disappears.
  verification: {
    google: '4pw0_c6SwinoVZfAEQYpZvWWPXSIm-fbFQ9N9CF-x7I',
  },
}

export const viewport: Viewport = {
  themeColor: '#3B82F6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body
        className="font-body antialiased"
        style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}
      >
        {/* GA4. Not loaded in automated browsers (scripted crawlers): Nov 2026 showed ~450 zero-engagement
            "Direct" Chrome visits from the US, Singapore, Brazil and Vietnam. gtag() stays defined so
            LeadAttribution's calls never throw. */}
        <Script id="ga-gtag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (!(navigator.webdriver||/HeadlessChrome|Lighthouse|PhantomJS/.test(navigator.userAgent))) {
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-C4DN5S74PT'; document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', 'G-C4DN5S74PT');
}`}
        </Script>
        <a href="#avn-main" className="skip-link">Skip to content</a>
        <Header />
        <PageTransition>
          <main><div id="avn-main">{children}</div></main>
        </PageTransition>
        <Footer />
        <WhatsAppFloat />
        <LeadAttribution />
      </body>
    </html>
  )
}
