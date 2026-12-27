import { skillGroups } from '@/data/skills'

export function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-shell skills-inner">
        <div className="skills-intro"><p className="eyebrow">My toolkit</p><h2>Good work takes<br />the right tools<span className="heading-period">.</span></h2><p>I bring product thinking and practical engineering together to take ideas from first sketch to working software.</p></div>
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <div className="skill-group" key={group.title}>
              <span className="skill-index">0{index + 1}</span>
              <div><h3>{group.title}</h3><div className="skill-items">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
