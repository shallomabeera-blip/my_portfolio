import Link from 'next/link'
import { projects } from '@/data/projects'
import { ProjectArtwork } from '@/components/project-artwork'

export function Projects() {
  return (
    <section className="portfolio-section portfolio-shell" id="projects">
      <div className="portfolio-section-heading">
        <p className="portfolio-eyebrow">Selected work</p>
        <h2>Projects<span>.</span></h2>
        <p className="portfolio-section-lede">I’ll add each project here as it’s ready to share.</p>
      </div>
      <div className="portfolio-project-grid">
        {projects.map((project) => (
          <article className="portfolio-project-card" key={project.slug}>
            {project.caseStudy ? (
              <Link className="portfolio-project-visual" href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
                <ProjectArtwork slug={project.slug} />
                <span className="portfolio-project-status" aria-hidden="true">View project ↗</span>
              </Link>
            ) : (
              <div className="portfolio-project-visual" role="img" aria-label={project.imageAlt}>
                <ProjectArtwork slug={project.slug} />
                <span className="portfolio-project-status">In progress</span>
              </div>
            )}
            <div className="portfolio-project-info">
              <p className="portfolio-eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.technologies.length > 0 && <div className="portfolio-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
