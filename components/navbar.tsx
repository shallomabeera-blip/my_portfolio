import Link from 'next/link'
import { site } from '@/data/site'

export function Navbar() {
  return (
    <header className="portfolio-header">
      <nav className="portfolio-shell portfolio-nav" aria-label="Main navigation">
        <Link className="portfolio-brand" href="/#home" aria-label={`${site.shortName}, home`}>
          {site.shortName.toUpperCase()}<span>.</span>
        </Link>
        <div className="portfolio-nav-links">
          <Link href="/#home">Home</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>
    </header>
  )
}
