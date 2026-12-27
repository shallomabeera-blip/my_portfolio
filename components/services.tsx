const services = [
  {
    title: 'Full-stack web development',
    description: 'Web applications shaped around real user needs, from backend functionality to polished interfaces.',
    skills: ['Python & Django', 'React & Next.js'],
  },
  {
    title: 'Frontend development',
    description: 'Responsive, user-focused interfaces with clear flows and thoughtful details across screen sizes.',
    skills: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Backend & REST APIs',
    description: 'Backend features and APIs that help web applications exchange data and work reliably.',
    skills: ['Django', 'REST APIs', 'PostgreSQL'],
  },
]

export function Services() {
  return (
    <section className="portfolio-section portfolio-services" id="services">
      <div className="portfolio-shell">
        <div className="portfolio-section-heading">
          <p className="portfolio-eyebrow">What I do</p>
          <h2>Services<span>.</span></h2>
          <p className="portfolio-section-lede">Practical digital solutions built with strong engineering and a focus on usability.</p>
        </div>
        <div className="portfolio-card-grid">
          {services.map((service, index) => (
            <article className="portfolio-service-card" key={service.title}>
              <span className="portfolio-card-index">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
