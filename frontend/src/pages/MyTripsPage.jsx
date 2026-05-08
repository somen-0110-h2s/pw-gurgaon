import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tripsApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import './MyTripsPage.css';

export default function MyTripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const res = await tripsApi.getAll();
      if (res.data.success) {
        setTrips(res.data.data);
      }
    } catch (err) {
      addToast('Failed to fetch your trips', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this trip?')) return;
    
    try {
      const res = await tripsApi.delete(id);
      if (res.data.success) {
        setTrips(prev => prev.filter(t => t.id !== id && t._id !== id));
        addToast('Trip deleted successfully', 'success');
      }
    } catch (err) {
      addToast('Failed to delete trip', 'error');
    }
  };

  return (
    <div className="page-wrapper my-trips-page">
      <div className="container">
        <div className="trips-header animate-fade-up">
          <p className="section-eyebrow">My Profile</p>
          <div className="flex justify-between items-center">
            <h1 className="section-title">Your Saved <span className="gradient-text">Journeys</span></h1>
            <Link to="/plan" className="btn btn-primary hide-mobile">✨ New Trip</Link>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center" style={{ height: '300px' }}>
            <div className="spinner"></div>
          </div>
        ) : trips.length === 0 ? (
          <div className="empty-trips glass-card animate-fade-up">
            <div className="empty-icon">🎒</div>
            <h2>No trips saved yet</h2>
            <p>Your dream itineraries will appear here once you've generated and saved them.</p>
            <Link to="/plan" className="btn btn-primary btn-lg">Start Planning Now</Link>
          </div>
        ) : (
          <div className="trips-grid animate-fade-up">
            {trips.map(trip => (
              <div 
                key={trip._id || trip.id} 
                className="trip-card glass-card"
                onClick={() => navigate(`/itinerary/${trip._id || trip.id}`)}
              >
                <div className="trip-card-content">
                  <div className="trip-card-main">
                    <h3 className="trip-title">{trip.title || `Trip to ${trip.destination}`}</h3>
                    <div className="trip-meta">
                      <span>📍 {trip.destination}</span>
                      <span>📅 {new Date(trip.startDate).toLocaleDateString()}</span>
                      <span>⏱️ {trip.duration} Days</span>
                    </div>
                  </div>
                  <div className="trip-status">
                    <span className="badge badge-success">{trip.status}</span>
                    <span className="trip-cost">${trip.totalEstimatedCost}</span>
                  </div>
                </div>
                <div className="trip-card-actions">
                  <button 
                    className="btn-delete" 
                    onClick={(e) => handleDelete(trip._id || trip.id, e)}
                    title="Delete Trip"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
