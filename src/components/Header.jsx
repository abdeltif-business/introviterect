export function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo" aria-hidden="true">N</span>
        <strong>NAJM / Sprint Hub</strong>
      </div>
      <nav className="header-nav" aria-label="Navigation principale">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#contact" className="header-btn">Rejoindre</a>
    </header>
  )
}
