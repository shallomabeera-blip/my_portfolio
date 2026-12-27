import Link from 'next/link'
import { site } from '@/data/site'

export function Hero() {
  return (
    <section className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Available for meaningful work</p>
        <h1>I build digital things that <span>make a difference.</span></h1>
        <p className="hero-intro">{site.intro}</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/#projects">Explore my work <span aria-hidden="true">↓</span></Link>
          <Link className="text-link" href="/#contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-meta">
          <span><span className="meta-icon">⌖</span> Based in {site.location}</span>
          <span><span className="meta-icon">✳</span> {site.role}</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract green illustration" role="img">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-card art-card-top"><span>Ideas</span><span className="art-card-dot" /></div>
        <div className="art-card art-card-bottom"><span>Built with care</span><span>✳</span></div>
        <div className="art-caption"><span>01 / 04</span><span>Curiosity → craft</span></div>
      </div>
      <div className="hero-bottom-line"><span>Thoughtful products. Real-world impact.</span><span>Scroll to explore ↓</span></div>
    </section>
  )
}
