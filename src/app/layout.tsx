import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const siteUrl = 'https://author-site-hare-tokidoki-neko.vercel.app'
const siteName = '晴れ時々猫 | 著者公式サイト'
const siteDescription = 'SF作家「晴れ時々猫」の公式サイト。作品一覧・お知らせ・リンク集。意識の果てを、物語にする。'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | 晴れ時々猫`,
  },
  description: siteDescription,
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: '晴れ時々猫',
    description: siteDescription,
    images: [{ url: '/images/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
