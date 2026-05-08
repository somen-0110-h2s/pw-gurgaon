export default function DestinationCard({ destination, onClick }) {
  const { name, country, rating, avgBudgetPerDay, tags, image, bestSeasons } = destination

  return (
    <div className="dest-card glass-card" onClick={() => onClick?.(destination)} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="dest-card-image">
        <img src={image} alt={name} loading="lazy" />
        <div className="dest-card-overlay" />
        <div className="dest-card-rating">
          ⭐ {rating}
        </div>
        <div className="dest-card-tags">
          {tags.slice(0, 2).map(tag => (
            <span key={tag} className="badge badge-info">{tag}</span>
          ))}
        </div>
      </div>
      <div className="dest-card-body">
        <div>
          <h3 className="dest-card-name">{name}</h3>
          <p className="dest-card-country">📍 {country}</p>
        </div>
        <div className="dest-card-meta">
          <div className="dest-budget">
            <span className="dest-budget-label">From</span>
            <span className="dest-budget-value gradient-text-accent">${avgBudgetPerDay?.budget}/day</span>
          </div>
          <div className="dest-seasons">
            <span className="dest-budget-label">Best time</span>
            <span className="dest-season-tags">{bestSeasons?.slice(0, 2).join(', ')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
