import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTrips } from '../context/TripContext';
import { useToast } from '../context/ToastContext';
import { itineraryApi, tripsApi } from '../services/api';
import './ItineraryPage.css';

export default function ItineraryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentItinerary, setCurrentItinerary, saveTrip, getTripById } = useTrips();
  const { addToast } = useToast();
  
  const [activeDay, setActiveDay] = useState(1);
  const [weather, setWeather] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // If id is not 'new', try to load from context or API
    if (id !== 'new') {
      const savedTrip = getTripById(id);
      if (savedTrip) {
        setCurrentItinerary(savedTrip);
      } else {
        // Fetch from API
        tripsApi.getById(id)
          .then(res => setCurrentItinerary(res.data.data))
          .catch(() => addToast('Failed to load trip', 'error'));
      }
    }
  }, [id]);

  useEffect(() => {
    if (currentItinerary?.destination) {
      itineraryApi.getWeather(currentItinerary.destination)
        .then(res => setWeather(res.data.data))
        .catch(err => console.warn('Weather fetch failed', err));
    }
  }, [currentItinerary?.destination]);

  if (!currentItinerary) {
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="text-center">
          <div className="spinner" style={{ margin: '0 auto 1.5rem' }}></div>
          <p>Loading your adventure...</p>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (id === 'new') {
        const res = await tripsApi.create({
          ...currentItinerary,
          title: `Trip to ${currentItinerary.destination}`,
          status: 'confirmed'
        });
        if (res.data.success) {
          addToast('Trip saved to your profile!', 'success');
          navigate('/my-trips');
        }
      } else {
        addToast('Trip is already saved.', 'info');
      }
    } catch (err) {
      addToast('Failed to save trip', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const currentDayData = currentItinerary.days.find(d => d.day === activeDay);

  return (
    <div className="page-wrapper itinerary-page">
      <div className="container">
        {/* Header Section */}
        <div className="itinerary-header animate-fade-up">
          <div className="itinerary-meta">
            <span className="badge badge-primary">{currentItinerary.duration} Days</span>
            <span className="badge badge-accent">{currentItinerary.budgetCategory}</span>
            <span className="badge badge-info">{currentItinerary.travelers} Traveler(s)</span>
          </div>
          <h1 className="section-title">Your Journey in <span className="gradient-text">{currentItinerary.destination}</span></h1>
          
          <div className="itinerary-actions">
            <button className="btn btn-secondary" onClick={() => window.print()}>🖨️ Print Plan</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : '💾 Save Trip'}
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="itinerary-overview grid-auto animate-fade-up">
          <div className="stat-card glass-card">
            <span className="stat-label">Total Est. Cost</span>
            <span className="stat-value">${currentItinerary.totalEstimatedCost}</span>
          </div>
          <div className="stat-card glass-card">
            <span className="stat-label">Daily Average</span>
            <span className="stat-value">${Math.round(currentItinerary.totalEstimatedCost / currentItinerary.duration)}</span>
          </div>
          {weather && (
            <div className="stat-card glass-card">
              <span className="stat-label">Today's Weather</span>
              <span className="stat-value">{weather.forecast[0].icon} {weather.forecast[0].high}°C</span>
            </div>
          )}
        </div>

        <div className="itinerary-content">
          {/* Day Selector */}
          <aside className="day-sidebar animate-fade-up">
            <h3 className="sidebar-title">Itinerary</h3>
            <div className="day-list">
              {currentItinerary.days.map(d => (
                <button 
                  key={d.day}
                  className={`day-btn ${activeDay === d.day ? 'active' : ''}`}
                  onClick={() => setActiveDay(d.day)}
                >
                  <span className="day-num">Day {d.day}</span>
                  <span className="day-theme">{d.theme}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Day Details */}
          <main className="day-details animate-fade-up">
            {currentDayData && (
              <div className="day-card glass-card">
                <div className="day-card-header">
                  <div>
                    <h2>Day {currentDayData.day}: {currentDayData.theme}</h2>
                    <p className="day-date">📅 {currentDayData.date}</p>
                  </div>
                  <div className="day-accommodation">
                    <span className="label">Accommodation:</span>
                    <p>🏨 {currentDayData.accommodation}</p>
                  </div>
                </div>

                <div className="activities-timeline">
                  {currentDayData.activities.map((act, idx) => (
                    <div key={idx} className={`activity-item type-${act.type}`}>
                      <div className="activity-time">{act.time}</div>
                      <div className="activity-dot"></div>
                      <div className="activity-info">
                        <div className="activity-header">
                          <h4 className="activity-title">{act.activity}</h4>
                          <span className={`badge badge-sm badge-${act.type}`}>{act.type}</span>
                        </div>
                        <div className="activity-meta">
                          <span>📍 {act.location}</span>
                          <span>⏱️ {act.duration}</span>
                          {act.cost > 0 && <span className="cost">💰 ${act.cost}</span>}
                        </div>
                        {act.notes && <p className="activity-notes">{act.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="day-footer">
                  <div className="day-cost-summary">
                    <span>Estimated Daily Cost:</span>
                    <span className="amount">${currentDayData.estimatedCost}</span>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Tips Section */}
        <section className="itinerary-tips animate-fade-up">
          <h3 className="section-title-sm">Travel <span className="gradient-text">Pro Tips</span></h3>
          <div className="tips-grid">
            {currentItinerary.tips?.map((tip, i) => (
              <div key={i} className="tip-item glass-card">
                <span className="tip-icon">💡</span>
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
