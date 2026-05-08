import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { destinationsApi } from '../services/api'
import DestinationCard from '../components/DestinationCard'
import './HomePage.css'

const HERO_DESTINATIONS = ['Bali, Indonesia', 'Paris, France', 'Tokyo, Japan', 'Santorini, Greece']

const STATS = [
  { value: '200+', label: 'Destinations', icon: '🌍' },
  { value: '50K+', label: 'Trips Planned', icon: '✈️' },
  { value: '98%', label: 'Satisfaction', icon: '⭐' },
  { value: 'Real-time', label: 'Updates', icon: '⚡' },
]

const FEATURES = [
  { icon: '🧠', title: 'AI-Powered Planning', desc: 'Smart itineraries generated based on your preferences, budget, and travel style.' },
  { icon: '⚡', title: 'Real-time Updates', desc: 'Live weather, local events, and crowd data integrated directly into your plan.' },
  { icon: '🎯', title: 'Personalized to You', desc: 'Dietary needs, mobility requirements, and interests all taken into account.' },
  { icon: '💰', title: 'Budget Optimization', desc: 'Cost breakdowns for every activity, accommodation, and transport option.' },
  { icon: '📱', title: 'Instant Itinerary', desc: 'Get a day-by-day travel plan in seconds, not hours of research.' },
  { icon: '🔄', title: 'Dynamic Adjustments', desc: 'Modify, swap, or regenerate any part of your itinerary on the fly.' },
]

export default function HomePage() {
  const [destinations, setDestinations] = useState([])
  const [heroIdx, setHeroIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => setHeroIdx(i => (i + 1) % HERO_DESTINATIONS.length), 3000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    destinationsApi.getAll()
      .then(r => setDestinations(r.data.data || []))
      .catch(() => setDestinations([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content animate-fade-up">
          <div className="hero-badge">
            <span>🚀</span> AI-Powered Travel Engine
          </div>
          <h1 className="hero-title">
            Plan Your Perfect Trip<br />
            to <span className="gradient-text hero-dest-cycle">{HERO_DESTINATIONS[heroIdx]}</span>
          </h1>
          <p className="hero-subtitle">
            Dynamically generate personalized itineraries based on your preferences,
            budget, and travel style — in seconds.
          </p>
          <div className="hero-actions">
            <Link to="/plan" className="btn btn-primary btn-lg">
              ✨ Start Planning Free
            </Link>
            <Link to="/destinations" className="btn btn-secondary btn-lg">
              🌍 Explore Destinations
            </Link>
          </div>
          <div className="hero-stats">
            {STATS.map(stat => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-icon">{stat.icon}</span>
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-eyebrow">Why WanderAI</p>
            <h2 className="section-title">Travel Planning, <span className="gradient-text">Reimagined</span></h2>
            <p className="section-subtitle" style={{ margin: '1rem auto 0' }}>
              Every feature built to turn your travel dreams into perfectly orchestrated reality.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="feature-card glass-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Destinations ── */}
      <section className="section destinations-section">
        <div className="container">
          <div className="section-header flex justify-between items-center">
            <div>
              <p className="section-eyebrow">Popular Now</p>
              <h2 className="section-title">Trending <span className="gradient-text">Destinations</span></h2>
            </div>
            <Link to="/destinations" className="btn btn-secondary hide-mobile">View All →</Link>
          </div>

          {loading ? (
            <div className="grid-auto">
              {[1,2,3].map(i => (
                <div key={i} className="glass-card" style={{ height: 320 }}>
                  <div className="skeleton" style={{ height: 200 }} />
                  <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div className="skeleton" style={{ height: 20, width: '60%' }} />
                    <div className="skeleton" style={{ height: 14, width: '40%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid-auto">
              {destinations.slice(0, 3).map(dest => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onClick={() => navigate(`/plan?destination=${dest.id}`)}
                />
              ))}
            </div>
          )}
          <div className="show-mobile" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <Link to="/destinations" className="btn btn-secondary">View All Destinations →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card glass-card">
            <div className="cta-orb" />
            <div className="cta-content">
              <h2 className="cta-title">Ready to Explore the World?</h2>
              <p className="cta-subtitle">
                Tell us where you want to go, your budget, and your travel style.
                We'll handle the rest.
              </p>
              <Link to="/plan" className="btn btn-accent btn-lg">
                🗺️ Plan My Trip Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
