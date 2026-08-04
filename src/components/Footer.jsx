import './Footer.css'

function Footer({ email, links, name }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__contact">
          <span>✉️ Email: {email}</span>
          {links.map((link) => (
            <span key={link.label}>
              {' '}
              |{' '}
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </span>
          ))}
        </p>
        <p className="footer__copy">
          © {new Date().getFullYear()} {name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
