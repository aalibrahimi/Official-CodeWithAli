import './[locale]/globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.name} | Web design and development studio in San Jose, CA`,
  description:
    'Atlas Studio designs, builds and hosts websites, web apps and mobile apps for small businesses and startups. Based in San Jose, California, working with clients worldwide in English, Spanish, Arabic and Dutch.',
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${SITE.name}, web design and development studio` }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning is required — next-themes applies the
    // dark/light class server-to-client via an inline script before
    // hydration. Without the suppressor, React complains about the
    // `class` attribute diff.
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          // New storage key — the old `theme` key was written to
          // by v1's manual localStorage juggling, so returning
          // visitors would have `light` cached from that bug and
          // next-themes would honor it. Fresh key = fresh default.
          storageKey="cwa-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}