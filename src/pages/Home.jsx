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
    title: 'Portafolio Personal (Portales Web 1)',
    stack: 'React, Vite, CSS',
    description: 'Portafolio personal construido con componentes reutilizables, desplegado en Vercel para la clase de Portales Web 1.',
    role: 'Individual',
    contribution: 'Diseñé y desarrollé este portafolio completo: estructura de componentes, contenido, diseño responsive y despliegue en Vercel.',
    links: [{ label: 'Repositorio', href: 'https://github.com/TU-USUARIO/TU-REPO' }],
  },
  {
    title: 'UNICAH - Gestión de Personal Académico',
    stack: 'Proyecto de equipo — clase de Portales Web',
    description: 'Sistema de catálogo de docentes para el Campus San Isidro de UNICAH: registro, edición y estado (activo/inactivo) del personal académico por periodo.',
    role: 'Equipo',
    contribution: 'Desarrollé el módulo de Docentes y el módulo de Secciones. También se creó una rama con la configuración para desplegar el Front-End en Vercel y el Back-End en Hostinger.',
    links: [
      { label: 'Repositorio', href: 'https://github.com/Fran-cruz/GestionAulas-Frontend' },
      { label: 'Cambios Vercel/Hostinger', href: 'https://github.com/Fran-cruz/GestionAulas-Frontend/compare/master...vercel-ready' },
    ],
    image: '/projects/unicah.png',
  },
  {
    title: 'SGDC - Municipalidad de Masica',
    stack: 'Proyecto de clase — Implementación de Sistemas de Software',
    description: 'Sistema de Gestión Documental de Catastro (SGDC v1.0) para la Municipalidad de Masica, con acceso restringido a la intranet municipal.',
    role: 'Equipo',
    contribution: 'Trabajé en el Front-End: desarrollé el Dashboard y el módulo de Historial.',
    links: [{ label: 'Repositorio', href: 'https://github.com/Fran-cruz/SGDC' }],
    image: '/projects/masica.png',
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