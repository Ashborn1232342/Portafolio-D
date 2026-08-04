import './ProjectCard.css'

function ProjectCard({ title, stack, description }) {
  return (
    <article className="project-card">
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__stack">{stack}</p>
      <p className="project-card__description">{description}</p>
    </article>
  )
}

export default ProjectCard
