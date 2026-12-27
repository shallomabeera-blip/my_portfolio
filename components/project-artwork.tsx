type ProjectArtworkProps = {
  slug: string
}

export function ProjectArtwork({ slug }: ProjectArtworkProps) {
  return (
    <div className={`project-art project-art-${slug}`} aria-hidden="true">
      <div className="nyodo-orbit" />
      <div className="nyodo-preview">
        <span className="nyodo-label">A NEW PROJECT</span>
        <span className="nyodo-title">Nyodo<span>.</span></span>
        <span className="nyodo-progress"><i /></span>
        <span className="nyodo-foot">Currently taking shape</span>
      </div>
      <span className="nyodo-spark" aria-hidden="true">✳</span>
    </div>
  )
}
