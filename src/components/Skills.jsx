import './Skills.css'

function Skills({ skills }) {
  return (
    <section className="skills">
      <h2 className="skills__title">Habilidades Técnicas</h2>
      <ul className="skills__list">
        {skills.map((skill) => (
          <li key={skill} className="skills__pill">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
