import Navbar from '../components/Navbar.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Projects from '../components/Projects.jsx'
import Footer from '../components/Footer.jsx'
import './Home.css'

const skills = [
  'Kotlin',
  'Android',
  'HTML/CSS',
  'JavaScript',
  'PHP/Laravel',
  'Arduino',
  'Python',
  'Git',
  'REST API',
  'Tkinter',
  'XML',
  'MySQL',
]

const projects = [
  {
    title: 'Sistema Control Acceso',
    stack: 'Arduino, Python, Tkinter',
    description: 'Sistema acceso con base de datos y GUI personalizada',
  },
  {
    title: 'App Calculadora iOS',
    stack: 'Kotlin, Android Studio',
    description: 'Aplicación calculadora con diseño moderno y responsivo',
  },
  {
    title: 'Gestor Biblioteca',
    stack: 'Laravel, MySQL, PHP',
    description: 'Sistema gestión biblioteca con Eloquent ORM y relaciones',
  },
]

const footerLinks = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/' },
  { label: 'Discord', href: '#' },
]

function scrollToProjects() {
  document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
}

function Home() {
  return (
    <div className="home">
      <Navbar />
      <main className="home__content">
        <ProfileHeader
          name="Darwyn Godoy"
          title="Estudiante Ingeniería en Ciencias de la Computación"
          avatarUrl="/avatar.svg"
          onViewProjects={scrollToProjects}
        />
        <About text="Soy un desarrollador apasionado por la tecnología con experiencia en desarrollo Android, Web, Backend y Sistemas Embebidos. Enfocado en crear soluciones innovadoras y aprender constantemente." />
        <Skills skills={skills} />
        <Projects projects={projects} />
      </main>
      <Footer email="darwyngodoy80@gmail.com" links={footerLinks} name="Darwyn Godoy" />
    </div>
  )
}

export default Home
