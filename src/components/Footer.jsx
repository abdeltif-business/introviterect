const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <h2 className="footer-title">
        najm<span>/</span>Sprint Hub
      </h2>
      <p className="footer-subtitle">Formation web</p>
      <nav className="footer-links" aria-label="Liens de pied de page">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
      </nav>
      <p className="footer-copy">
        © {year} najm/Sprint Hub. Tous droits réservés.
      </p>
    </footer>
  )
}
