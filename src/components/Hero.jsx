export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-grid">
        <div>
          <div className="hero-pill">FORMATION WEB 2026-2027</div>
          <h1 className="hero-title">
            Une semaine.<br />
            <span className="hero-title-accent">Un sprint. Un projet.</span>
          </h1>
          <p className="hero-lead">
            Apprenez en construisant. Chaque semaine, un nouveau défi pour passer du JavaScript à une application React complète.
          </p>
          <div className="hero-actions">
            <a href="#programme" className="btn btn-forest">Découvrir le programme</a>
            <a href="#projet" className="btn btn-outline">Voir le projet React</a>
          </div>
        </div>
        <aside className="hero-panel">
          <div>
            <span className="hero-panel-kicker">NAJM / Sprint Hub</span>
            <h2 className="hero-panel-title">Le programme en chiffres</h2>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">7</div>
              <div className="hero-stat-label">sprints</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">5</div>
              <div className="hero-stat-label">jours / sprint</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">2</div>
              <div className="hero-stat-label">groupes</div>
            </div>
          </div>
          <div className="hero-panel-footer">
            <span>Un projet concret à chaque sprint</span>
            <span className="hero-panel-badge">Sprint 02</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
