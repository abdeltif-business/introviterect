export function FeatureCard({ number, title, description }) {
  return (
    <div className="feature-card">
      <div className="card-number">{number}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}
