export type Project = {
  slug: string
  title: string
  eyebrow: string
  description: string
  imageAlt: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  caseStudy?: {
    problem: string
    solution: string
    role: string
    challenges: string
    outcome: string
  }
}

export const projects: Project[] = [
  {
    slug: 'nyodo',
    title: 'Nyodo',
    eyebrow: 'In progress · Details coming soon',
    description: 'Nyodo is in progress. More details will be added as the project takes shape.',
    imageAlt: 'Abstract preview artwork for Nyodo',
    technologies: [],
    liveUrl: '#',
    githubUrl: '#',
  },
]
