import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { itineraryApi, destinationsApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useTrips } from '../context/TripContext';
import './PlanPage.css';

export default function PlanPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { setCurrentItinerary } = useTrips();

  const [loading, setLoading] = useState(false);
  const [destinations, setDestinations] = useState([]);
  
  const [formData, setFormData] = useState({
    destination: searchParams.get('destination') || '',
    startDate: new Date().toISOString().split('T')[0],
    duration: 3,
    budget: 1000,
    budgetCategory: 'moderate',
    travelers: 1,
    travelStyle: [],
    preferences: {
      accommodation: 'mid_range',
      transport: 'mixed',
      cuisine: [],
      activities: []
    }
  });

  useEffect(() => {
    destinationsApi.getAll()
      .then(res => setDestinations(res.data.data))
      .catch(err => console.error('Failed to fetch destinations', err));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleStyleToggle = (style) => {
    setFormData(prev => {
      const current = prev.travelStyle;
      const updated = current.includes(style)
        ? current.filter(s => s !== style)
        : [...current, style];
      return { ...prev, travelStyle: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await itineraryApi.generate(formData);
      if (res.data.success) {
        setCurrentItinerary(res.data.data);
        addToast('Itinerary generated successfully!', 'success');
        navigate('/itinerary/new');
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to generate itinerary', 'error');
    } finally {
      setLoading(false);
    }
  };

  const travelStyles = [
    { id: 'adventure', label: 'Adventure', icon: '🧗' },
    { id: 'relaxation', label: 'Relaxation', icon: '🧘' },
    { id: 'culture', label: 'Culture', icon: '🏛️' },
    { id: 'food', label: 'Foodie', icon: '🍜' },
    { id: 'nature', label: 'Nature', icon: '🌿' },
    { id: 'luxury', label: 'Luxury', icon: '💎' },
  ];

  return (
    <div className="page-wrapper plan-page">
      <div className="container">
        <div className="plan-header animate-fade-up">
          <p className="section-eyebrow">Trip Designer</p>
          <h1 className="section-title">Create Your <span className="gradient-text">Dream Trip</span></h1>
          <p className="section-subtitle">Fill in your preferences and let our engine craft the perfect journey for you.</p>
        </div>

        <form className="plan-form glass-card animate-fade-up" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3 className="form-section-title"><span>1</span> Basic Information</h3>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Destination</label>
                <select 
                  className="form-select" 
                  name="destination" 
                  value={formData.destination} 
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a destination</option>
                  {destinations.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                  <option value="custom">Somewhere else...</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Start Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  name="startDate" 
                  value={formData.startDate} 
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Duration (Days)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  name="duration" 
                  min="1" max="30"
                  value={formData.duration} 
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Travelers</label>
                <input 
                  type="number" 
                  className="form-input" 
                  name="travelers" 
                  min="1" max="10"
                  value={formData.travelers} 
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Budget ($)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  name="budget" 
                  min="100"
                  value={formData.budget} 
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title"><span>2</span> Preferences</h3>
            <div className="form-group">
              <label className="form-label">Travel Style (Select multiple)</label>
              <div className="style-chips">
                {travelStyles.map(style => (
                  <button
                    key={style.id}
                    type="button"
                    className={`style-chip ${formData.travelStyle.includes(style.id) ? 'active' : ''}`}
                    onClick={() => handleStyleToggle(style.id)}
                  >
                    <span>{style.icon}</span> {style.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Budget Category</label>
                <select 
                  className="form-select" 
                  name="budgetCategory" 
                  value={formData.budgetCategory} 
                  onChange={handleInputChange}
                >
                  <option value="budget">Economy / Budget</option>
                  <option value="moderate">Standard / Moderate</option>
                  <option value="luxury">Luxury / Premium</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Transport</label>
                <select 
                  className="form-select" 
                  name="preferences.transport" 
                  value={formData.preferences.transport} 
                  onChange={handleInputChange}
                >
                  <option value="public">Public Transport</option>
                  <option value="mixed">Mixed (Public & Private)</option>
                  <option value="private">Private / Taxi</option>
                  <option value="rental">Rental Car</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? <div className="spinner btn-spinner"></div> : '✨ Generate Itinerary'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
