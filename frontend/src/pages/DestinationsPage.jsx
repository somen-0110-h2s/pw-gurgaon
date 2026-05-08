import { useState, useEffect } from 'react'
import { destinationsApi } from '../services/api'
import DestinationCard from '../components/DestinationCard'
import { useNavigate } from 'react-router-dom'
import './DestinationsPage.css'

const CONTINENTS = ['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania']
const TAGS = ['beach', 'culture', 'food', 'adventure', 'romance', 'luxury', 'nature', 'history']

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [continent, setContinent] = useState('All')
  const [activeTag, setActiveTag] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    destinationsApi.getAll()
      .then(r => { setDestinations(r.data.data || []); setFiltered(r.data.data || []) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = [...destinations]
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(d => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q))
    }
    if (continent !== 'All') result = result.filter(d => d.continent === continent)
    if (activeTag) result = result.filter(d => d.tags?.includes(activeTag))
    setFiltered(result)
  }, [search, continent, activeTag, destinations])

  return (
    <div className="page-wrapper destinations-page">
      <div className="container">
        <div className="destinations-header animate-fade-up">
          <p className="section-eyebrow">Explore the World</p>
          <h1 className="section-title">Find Your Next <span className="gradient-text">Adventure</span></h1>
          <p className="section-subtitle">
            {destinations.length} handpicked destinations waiting to be explored
          </p>
        </div>

        {/* Filters */}
        <div className="dest-filters glass-card animate-fade-up">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              className="form-input search-input"
              placeholder="Search destinations or countries..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-row">
            <div className="continent-filters">
              {CONTINENTS.map(c => (
                <button
                  key={c}
                  className={`filter-chip ${continent === c ? 'active' : ''}`}
                  onClick={() => setContinent(c)}
                >{c}</button>
              ))}
            </div>
          </div>
          <div className="tag-filters">
            <span className="filter-label">Tags:</span>
            {TAGS.map(tag => (
              <button
                key={tag}
                className={`filter-chip tag-chip ${activeTag === tag ? 'active' : ''}`}
                onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
              >#{tag}</button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="results-bar">
          <span className="results-count">
            {filtered.length} destination{filtered.length !== 1 ? 's' : ''} found
          </span>
          {(search || continent !== 'All' || activeTag) && (
            <button className="btn btn-sm btn-secondary" onClick={() => { setSearch(''); setContinent('All'); setActiveTag('') }}>
              ✕ Clear Filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid-auto">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="glass-card" style={{ height: 320 }}>
                <div className="skeleton" style={{ height: 200 }} />
                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="skeleton" style={{ height: 20, width: '60%' }} />
                  <div className="skeleton" style={{ height: 14, width: '40%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state glass-card">
            <div className="empty-icon">🌍</div>
            <h3>No destinations found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="btn btn-secondary" onClick={() => { setSearch(''); setContinent('All'); setActiveTag('') }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid-auto animate-fade-up">
            {filtered.map(dest => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onClick={() => navigate(`/plan?destination=${dest.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
