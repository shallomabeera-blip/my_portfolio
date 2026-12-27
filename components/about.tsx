import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/data/site'

export function About() {
  return (
    <>
      <section className="portfolio-shell portfolio-intro" id="home">
        <div className="portfolio-intro-copy" id="about">
          <p className="portfolio-eyebrow">Software engineer &amp; full-stack developer</p>
          <h1>Hi, I’m <span>{site.shortName}.</span></h1>
          <p className="portfolio-lede">I’m a full-stack developer based in {site.location}, passionate about turning thoughtful ideas into practical, user-focused digital products. I work mainly with Python, Django, React, Next.js and REST APIs.</p>
          <div className="portfolio-actions">
            <a className="portfolio-button portfolio-button-primary" href={`mailto:${site.email}`}>Hire me</a>
            <Link className="portfolio-button portfolio-button-outline" href="/#contact">Contact me</Link>
          </div>
          <div className="portfolio-socials" aria-label="Social profiles">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>
        </div>
        <figure className="portfolio-portrait">
          <Image src="/images/shalom-abeera.png" alt={`Portrait of ${site.name}`} fill priority sizes="(max-width: 760px) 70vw, 340px" />
        </figure>
      </section>
      <section className="portfolio-section portfolio-shell" aria-labelledby="about-heading">
        <div className="portfolio-section-heading">
          <p className="portfolio-eyebrow">A little about me</p>
          <h2 id="about-heading">About<span>.</span></h2>
          <p className="portfolio-section-lede">Thoughtful ideas, practical engineering, and a focus on work that makes a difference.</p>
        </div>
        <div className="portfolio-card-grid">
          <article className="portfolio-info-card">
            <span className="portfolio-card-index">01</span>
            <h3>Who I am</h3>
            <p>I’m a full-stack developer based in Uganda, with experience developing, testing and deploying web applications for real-world needs.</p>
          </article>
          <article className="portfolio-info-card">
            <span className="portfolio-card-index">02</span>
            <h3>Technical toolkit</h3>
            <p>Python, Django, React, Next.js and REST APIs, alongside TypeScript, PostgreSQL and modern web tools.</p>
          </article>
          <article className="portfolio-info-card">
            <span className="portfolio-card-index">03</span>
            <h3>Beyond the code</h3>
            <p>I enjoy working in teams, sharing ideas and feedback, learning new skills, and building things that make everyday life better.</p>
          </article>
        </div>
      </section>
    </>
  )
}
