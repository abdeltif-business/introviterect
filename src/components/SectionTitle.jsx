export function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-title ${light ? 'light' : ''}`}>
      <div className="eyebrow">{kicker}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
