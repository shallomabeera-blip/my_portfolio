import type { Metadata } from 'next'
import './globals.css'
import './portfolio.css'
import { site } from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Full-stack developer`, template: `%s — ${site.shortName}` },
  description: 'Full-stack developer in Uganda building thoughtful platforms with real-world impact. Open to remote roles.',
  openGraph: { title: `${site.name} — Full-stack developer`, description: site.tagline, url: site.url, siteName: site.name, type: 'website' },
  twitter: { card: 'summary_large_image', title: `${site.name} — Full-stack developer`, description: site.tagline },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
