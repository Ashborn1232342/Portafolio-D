import './ProjectCard.css'

function ProjectCard({ title, stack, description, role, contribution, links, image }) {
    return (
        <article className="project-card">
            {image && (
                <div className="project-card__image-wrap">
                    <img className="project-card__image" src={image} alt={`Captura del proyecto ${title}`} loading="lazy" />
                </div>
            )}
            <div className="project-card__body">
                <div className="project-card__head">
                    <h3 className="project-card__title">{title}</h3>
                    {role && (
                        <span className={`project-card__badge project-card__badge--${role === 'Equipo' ? 'team' : 'solo'}`}>
              {role}
            </span>
                    )}
                </div>
                {stack && <p className="project-card__stack">{stack}</p>}
                <p className="project-card__description">{description}</p>
                {contribution && (
                    <p className="project-card__contribution">
                        <strong>Mi aporte:</strong> {contribution}
                    </p>
                )}
                {links && links.length > 0 && (
                    <div className="project-card__links">
                        {links.map((l) => (
                            <a key={l.href} className="project-card__link" href={l.href} target="_blank" rel="noreferrer">
                                {l.label} →
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </article>
    )
}

export default ProjectCard