const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory store (fallback when MongoDB is not available)
let trips = [];

const tryMongoose = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

const Trip = (() => {
  try { return require('../models/Trip'); } catch { return null; }
})();

// GET all trips
router.get('/', async (req, res) => {
  try {
    if (tryMongoose() && Trip) {
      const data = await Trip.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: data.length, data });
    }
    res.json({ success: true, count: trips.length, data: trips.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single trip
router.get('/:id', async (req, res) => {
  try {
    if (tryMongoose() && Trip) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
      return res.json({ success: true, data: trip });
    }
    const trip = trips.find(t => t.id === req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    res.json({ success: true, data: trip });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create trip
router.post('/', async (req, res) => {
  try {
    if (tryMongoose() && Trip) {
      const trip = new Trip(req.body);
      await trip.save();
      return res.status(201).json({ success: true, data: trip });
    }
    const trip = { id: uuidv4(), ...req.body, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    trips.push(trip);
    res.status(201).json({ success: true, data: trip });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update trip
router.put('/:id', async (req, res) => {
  try {
    if (tryMongoose() && Trip) {
      const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
      return res.json({ success: true, data: trip });
    }
    const idx = trips.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Trip not found' });
    trips[idx] = { ...trips[idx], ...req.body, updatedAt: new Date().toISOString() };
    res.json({ success: true, data: trips[idx] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE trip
router.delete('/:id', async (req, res) => {
  try {
    if (tryMongoose() && Trip) {
      const trip = await Trip.findByIdAndDelete(req.params.id);
      if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
      return res.json({ success: true, message: 'Trip deleted' });
    }
    const idx = trips.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Trip not found' });
    trips.splice(idx, 1);
    res.json({ success: true, message: 'Trip deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
