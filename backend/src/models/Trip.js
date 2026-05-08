const mongoose = require('mongoose');

const DayActivitySchema = new mongoose.Schema({
  time: { type: String, required: true },
  activity: { type: String, required: true },
  type: { type: String, enum: ['sightseeing', 'food', 'adventure', 'culture', 'relaxation', 'transport'], default: 'sightseeing' },
  location: String,
  duration: String,
  cost: Number,
  notes: String,
});

const DayPlanSchema = new mongoose.Schema({
  day: { type: Number, required: true },
  date: String,
  theme: String,
  activities: [DayActivitySchema],
  accommodation: String,
  estimatedCost: Number,
});

const TripSchema = new mongoose.Schema({
  title: { type: String, required: true },
  destination: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  duration: { type: Number, required: true },
  budget: { type: Number, required: true },
  budgetCategory: { type: String, enum: ['budget', 'moderate', 'luxury'], default: 'moderate' },
  travelers: { type: Number, default: 1 },
  travelStyle: [{ type: String }],
  preferences: {
    accommodation: { type: String, enum: ['hostel', 'budget_hotel', 'mid_range', 'luxury', 'resort'], default: 'mid_range' },
    transport: { type: String, enum: ['public', 'mixed', 'private', 'rental'], default: 'mixed' },
    cuisine: [String],
    activities: [String],
  },
  constraints: {
    dietaryRestrictions: [String],
    mobilityNeeds: Boolean,
    kidsIncluded: Boolean,
    petsIncluded: Boolean,
  },
  itinerary: [DayPlanSchema],
  totalEstimatedCost: Number,
  status: { type: String, enum: ['draft', 'confirmed', 'completed'], default: 'draft' },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

TripSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Trip', TripSchema);
