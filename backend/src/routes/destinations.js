const express = require('express');
const router = express.Router();
const destinations = require('../data/destinations');

// GET all destinations with optional filters
router.get('/', (req, res) => {
  let result = [...destinations];
  const { search, continent, tag, budget } = req.query;

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.tags.some(t => t.includes(q))
    );
  }
  if (continent) result = result.filter(d => d.continent.toLowerCase() === continent.toLowerCase());
  if (tag) result = result.filter(d => d.tags.includes(tag.toLowerCase()));
  if (budget) {
    result = result.map(d => ({
      ...d,
      dailyCost: d.avgBudgetPerDay[budget] || d.avgBudgetPerDay.moderate,
    }));
  }

  res.json({ success: true, count: result.length, data: result });
});

// GET destination by ID
router.get('/:id', (req, res) => {
  const dest = destinations.find(d => d.id === req.params.id);
  if (!dest) return res.status(404).json({ success: false, message: 'Destination not found' });
  res.json({ success: true, data: dest });
});

// GET trending destinations (top 3 by rating)
router.get('/featured/trending', (req, res) => {
  const trending = [...destinations]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  res.json({ success: true, data: trending });
});

module.exports = router;
