import ProjectCard from './ProjectCard.jsx'
import './Projects.css'

function Projects({ projects }) {
    return (
        <section id="proyectos" className="projects">
            <h2 className="projects__title">Proyectos Destacados</h2>
            <div className="projects__list">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        title={project.title}
                        stack={project.stack}
                        description={project.description}
                        role={project.role}
                        contribution={project.contribution}
                        links={project.links}
                    />
                ))}
            </div>
        </section>
    )
}

export default Projects