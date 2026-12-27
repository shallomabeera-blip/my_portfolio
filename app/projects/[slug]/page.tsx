import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { ProjectArtwork } from '@/components/project-artwork'

export function generateStaticParams() { return projects.filter((project) => project.caseStudy).map((project) => ({ slug: project.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  return project?.caseStudy ? { title: project.title, description: project.description, openGraph: { title: `${project.title} — ${site.shortName}`, description: project.description } } : {}
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project?.caseStudy) notFound()
  const caseStudy = project.caseStudy
  const sections = [
    ['The problem', caseStudy.problem], ['The solution', caseStudy.solution], ['My role', caseStudy.role],
    ['Challenges', caseStudy.challenges], ['The outcome', caseStudy.outcome],
  ]
  return <main className="case-page"><div className="case-shell">
    <Link href="/#projects" className="back-link"><span aria-hidden="true">←</span> All projects</Link>
    <div className="case-heading"><p className="eyebrow">{project.eyebrow}</p><h1>{project.title}</h1><p className="case-lede">{project.description}</p>
      <div className="tag-list">{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
      <div className="case-links">{project.liveUrl !== '#' && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Visit project <span aria-hidden="true">↗</span></a>}{project.githubUrl !== '#' && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">View source <span aria-hidden="true">↗</span></a>}</div>
    </div>
    <div className={`case-image case-art-${project.slug}`} role="img" aria-label={project.imageAlt}><ProjectArtwork slug={project.slug} /></div>
    <div className="case-content"><div className="case-aside"><span>Case study</span><span>Uganda · {site.name}</span></div><div className="case-sections">{sections.map(([title, body]) => <section className="case-section" key={title}><h2>{title}</h2><p>{body}</p></section>)}<section className="case-section"><h2>Tech used</h2><p>{project.technologies.join(' · ')}</p></section></div></div>
    <footer className="case-footer"><span>Have a project in mind?</span><Link href="/#contact">Let’s talk <span aria-hidden="true">↗</span></Link></footer>
  </div></main>
}
