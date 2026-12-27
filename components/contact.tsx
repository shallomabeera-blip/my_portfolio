import { site } from '@/data/site'

export function Contact() {
  return (
    <section className="portfolio-section portfolio-contact" id="contact">
      <div className="portfolio-shell">
        <div className="portfolio-section-heading">
          <p className="portfolio-eyebrow">Let’s talk</p>
          <h2>Contact<span>.</span></h2>
          <p className="portfolio-section-lede">Have a project or opportunity in mind? I’d be glad to hear from you.</p>
        </div>
        <div className="portfolio-contact-card">
          <div>
            <span className="portfolio-card-index">Get in touch</span>
            <h3>{site.shortName}</h3>
          </div>
          <a href={`mailto:${site.email}`}><span>Email</span><strong>{site.email}</strong><span aria-hidden="true">↗</span></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Connect with me</strong><span aria-hidden="true">↗</span></a>
          <a href={site.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>View profile</strong><span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}
