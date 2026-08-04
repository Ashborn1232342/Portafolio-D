import './About.css'

function About({ text }) {
  return (
    <section className="about">
      <h2 className="about__title">Sobre Mí</h2>
      <p className="about__text">{text}</p>
    </section>
  )
}

export default About
