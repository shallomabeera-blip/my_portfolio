import Link from 'next/link'
import { site } from '@/data/site'

const hasLink = (value: string) => value.startsWith('https://') && !value.includes('example.com') && !value.includes('[')

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-shell portfolio-footer-inner">
        <Link className="portfolio-brand" href="/#home">{site.shortName.toUpperCase()}<span>.</span></Link>
        <span>Made with care in {site.location}</span>
        <div className="portfolio-footer-links">
          {hasLink(site.github) && <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {hasLink(site.linkedin) && <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
          <span>© {new Date().getFullYear()} {site.shortName}</span>
        </div>
      </div>
    </footer>
  )
}
