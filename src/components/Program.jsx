import { SectionTitle } from './SectionTitle'
import { FeatureCard } from './FeatureCard'
import { programData } from '../data/program'

export function Program() {
  return (
    <section id="programme" className="program-section container">
      <SectionTitle
        kicker="Le programme"
        title="Apprendre, pratiquer, livrer."
        text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
      />
      <div className="cards-grid">
        {programData.map((item) => (
          <FeatureCard
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  )
}
