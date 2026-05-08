const express = require('express');
const router = express.Router();
const { generateItinerary } = require('../services/itineraryEngine');

// POST generate itinerary
router.post('/generate', (req, res) => {
  try {
    const { destination, duration, budget, budgetCategory, travelers, travelStyle, preferences, constraints, startDate } = req.body;

    if (!destination || !duration || !budget) {
      return res.status(400).json({ success: false, message: 'destination, duration, and budget are required' });
    }

    const itinerary = generateItinerary({
      destination,
      duration: parseInt(duration),
      budget: parseFloat(budget),
      budgetCategory: budgetCategory || 'moderate',
      travelers: parseInt(travelers) || 1,
      travelStyle: travelStyle || [],
      preferences: preferences || {},
      constraints: constraints || {},
      startDate: startDate ? new Date(startDate) : new Date(),
    });

    res.json({ success: true, data: itinerary });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST update itinerary day
router.post('/update-day', (req, res) => {
  try {
    const { itinerary, dayIndex, updates } = req.body;
    if (!itinerary || dayIndex === undefined) {
      return res.status(400).json({ success: false, message: 'itinerary and dayIndex are required' });
    }
    const updated = [...itinerary];
    updated[dayIndex] = { ...updated[dayIndex], ...updates };
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET weather mock for destination
router.get('/weather/:destination', (req, res) => {
  const weatherData = generateMockWeather(req.params.destination);
  res.json({ success: true, data: weatherData });
});

function generateMockWeather(destination) {
  const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
  const forecast = Array.from({ length: 7 }, (_, i) => ({
    day: i,
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    high: Math.round(20 + Math.random() * 15),
    low: Math.round(10 + Math.random() * 10),
    humidity: Math.round(40 + Math.random() * 40),
    icon: ['☀️', '⛅', '☁️', '🌧️', '🌤️'][Math.floor(Math.random() * 5)],
  }));
  return { destination, forecast, updatedAt: new Date().toISOString() };
}

module.exports = router;
