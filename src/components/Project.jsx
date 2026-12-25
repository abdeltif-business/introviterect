import { SectionTitle } from './SectionTitle'

export function Project() {
  return (
    <section id="projet" className="project-section">
      <div className="container project-content">
        <div>
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            light={true}
          />
          <ul>
            <li>Vite + React</li>
            <li>JSX &amp; props</li>
            <li>CSS responsive</li>
            <li>Livraison GitHub</li>
          </ul>
        </div>
        <div className="code-card">
          <pre>
{`const App = () => {
  return (
    <Header />
    <Hero />
    <Program />
  );
}`}
          </pre>
        </div>
      </div>
    </section>
  )
}
