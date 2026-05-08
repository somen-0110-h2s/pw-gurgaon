const destinations = require('../data/destinations');

const ACTIVITY_TEMPLATES = {
  sightseeing: [
    { time: '09:00', type: 'sightseeing', duration: '2 hours' },
    { time: '14:00', type: 'sightseeing', duration: '2 hours' },
  ],
  food: [
    { time: '08:00', type: 'food', duration: '45 min' },
    { time: '12:30', type: 'food', duration: '1 hour' },
    { time: '19:00', type: 'food', duration: '1.5 hours' },
  ],
  adventure: [
    { time: '07:00', type: 'adventure', duration: '3 hours' },
    { time: '15:00', type: 'adventure', duration: '2 hours' },
  ],
  culture: [
    { time: '10:00', type: 'culture', duration: '2 hours' },
    { time: '15:00', type: 'culture', duration: '1.5 hours' },
  ],
  relaxation: [
    { time: '10:00', type: 'relaxation', duration: '2 hours' },
    { time: '16:00', type: 'relaxation', duration: '2 hours' },
  ],
};

const DESTINATION_ACTIVITIES = {
  bali: [
    { activity: 'Visit Tanah Lot Temple at sunset', type: 'culture', cost: 5, location: 'Tanah Lot' },
    { activity: 'Explore Ubud Monkey Forest', type: 'sightseeing', cost: 5, location: 'Ubud' },
    { activity: 'Trek Tegallalang Rice Terraces', type: 'adventure', cost: 3, location: 'Tegallalang' },
    { activity: 'Sunrise hike at Mount Batur', type: 'adventure', cost: 30, location: 'Kintamani' },
    { activity: 'Take a Balinese cooking class', type: 'culture', cost: 40, location: 'Ubud' },
    { activity: 'Surf at Seminyak Beach', type: 'adventure', cost: 25, location: 'Seminyak' },
    { activity: 'Traditional Balinese massage & spa', type: 'relaxation', cost: 20, location: 'Seminyak' },
    { activity: 'Visit Uluwatu Temple & Kecak dance', type: 'culture', cost: 10, location: 'Uluwatu' },
    { activity: 'Breakfast at a jungle cafe', type: 'food', cost: 12, location: 'Ubud' },
    { activity: 'Nasi Goreng dinner at local warung', type: 'food', cost: 6, location: 'Kuta' },
    { activity: 'Snorkeling at Blue Lagoon', type: 'adventure', cost: 20, location: 'Padang Bai' },
    { activity: 'Watch traditional Barong dance', type: 'culture', cost: 12, location: 'Batubulan' },
  ],
  paris: [
    { activity: 'Ascend the Eiffel Tower', type: 'sightseeing', cost: 27, location: 'Champ de Mars' },
    { activity: 'Explore the Louvre Museum', type: 'culture', cost: 17, location: 'Louvre' },
    { activity: 'Walk along the Champs-Élysées', type: 'sightseeing', cost: 0, location: 'Champs-Élysées' },
    { activity: 'Cruise on the Seine River', type: 'sightseeing', cost: 15, location: 'Seine River' },
    { activity: 'Visit Musée d\'Orsay', type: 'culture', cost: 14, location: 'Left Bank' },
    { activity: 'Explore Montmartre & Sacré-Cœur', type: 'culture', cost: 0, location: 'Montmartre' },
    { activity: 'French pastry tasting tour', type: 'food', cost: 30, location: 'Various Bakeries' },
    { activity: 'Wine & cheese tasting', type: 'food', cost: 45, location: 'Le Marais' },
    { activity: 'Visit Palace of Versailles', type: 'culture', cost: 20, location: 'Versailles' },
    { activity: 'Evening at a Michelin-star bistro', type: 'food', cost: 80, location: 'Saint-Germain' },
    { activity: 'Explore Centre Pompidou', type: 'culture', cost: 14, location: 'Beaubourg' },
    { activity: 'Stroll through Luxembourg Gardens', type: 'relaxation', cost: 0, location: 'Latin Quarter' },
  ],
  tokyo: [
    { activity: 'Visit Senso-ji Temple at dawn', type: 'culture', cost: 0, location: 'Asakusa' },
    { activity: 'Experience Shibuya Crossing', type: 'sightseeing', cost: 0, location: 'Shibuya' },
    { activity: 'Explore teamLab Borderless', type: 'culture', cost: 32, location: 'Odaiba' },
    { activity: 'Sushi breakfast at Tsukiji Market', type: 'food', cost: 25, location: 'Tsukiji' },
    { activity: 'Day trip to Mount Fuji', type: 'adventure', cost: 50, location: 'Fuji-san' },
    { activity: 'Anime & manga shopping in Akihabara', type: 'culture', cost: 30, location: 'Akihabara' },
    { activity: 'Traditional tea ceremony', type: 'culture', cost: 35, location: 'Hamarikyu' },
    { activity: 'Ramen tasting tour', type: 'food', cost: 20, location: 'Various' },
    { activity: 'Watch sumo wrestling', type: 'culture', cost: 40, location: 'Ryogoku' },
    { activity: 'Explore Shinjuku Gyoen garden', type: 'relaxation', cost: 5, location: 'Shinjuku' },
    { activity: 'Robot Restaurant show', type: 'culture', cost: 80, location: 'Shinjuku' },
    { activity: 'Onsen experience', type: 'relaxation', cost: 15, location: 'Various' },
  ],
  'new-york': [
    { activity: 'Visit Statue of Liberty & Ellis Island', type: 'sightseeing', cost: 23, location: 'Liberty Island' },
    { activity: 'Explore Central Park by bike', type: 'adventure', cost: 15, location: 'Central Park' },
    { activity: 'Times Square experience', type: 'sightseeing', cost: 0, location: 'Midtown' },
    { activity: 'MoMA or Metropolitan Museum', type: 'culture', cost: 25, location: 'Upper East Side' },
    { activity: 'Walk Brooklyn Bridge', type: 'sightseeing', cost: 0, location: 'Brooklyn' },
    { activity: 'Broadway show evening', type: 'culture', cost: 120, location: 'Theater District' },
    { activity: 'NYC pizza slice tour', type: 'food', cost: 15, location: 'Various' },
    { activity: 'High Line walk', type: 'sightseeing', cost: 0, location: 'Chelsea' },
    { activity: 'Rooftop bar sundowners', type: 'relaxation', cost: 30, location: 'Various' },
    { activity: 'Chelsea Market food tour', type: 'food', cost: 40, location: 'Chelsea' },
    { activity: 'Top of the Rock observation deck', type: 'sightseeing', cost: 40, location: 'Rockefeller Center' },
    { activity: 'Brooklyn Flea Market', type: 'culture', cost: 0, location: 'Brooklyn' },
  ],
  santorini: [
    { activity: 'Watch the sunset from Oia', type: 'sightseeing', cost: 0, location: 'Oia' },
    { activity: 'Akrotiri archaeological excavations', type: 'culture', cost: 12, location: 'Akrotiri' },
    { activity: 'Relax at Red Beach', type: 'relaxation', cost: 0, location: 'Red Beach' },
    { activity: 'Catamaran sailing tour', type: 'adventure', cost: 75, location: 'Caldera' },
    { activity: 'Local wine tasting at vineyard', type: 'food', cost: 35, location: 'Pyrgos' },
    { activity: 'Explore Fira town & caldera views', type: 'sightseeing', cost: 0, location: 'Fira' },
    { activity: 'Fresh seafood dinner by the sea', type: 'food', cost: 50, location: 'Ammoudi Bay' },
    { activity: 'Hike Fira to Oia trail', type: 'adventure', cost: 0, location: 'Cliff trail' },
    { activity: 'Visit Perissa black sand beach', type: 'relaxation', cost: 0, location: 'Perissa' },
    { activity: 'Snorkeling & cliff diving', type: 'adventure', cost: 25, location: 'Various' },
    { activity: 'Cooking class with local chef', type: 'culture', cost: 60, location: 'Oia' },
    { activity: 'Volcano hot springs tour', type: 'adventure', cost: 20, location: 'Nea Kameni' },
  ],
  dubai: [
    { activity: 'Ascend the Burj Khalifa at sunset', type: 'sightseeing', cost: 45, location: 'Downtown Dubai' },
    { activity: 'Dubai Mall & Dubai Fountain show', type: 'sightseeing', cost: 0, location: 'Downtown' },
    { activity: 'Desert safari with BBQ dinner', type: 'adventure', cost: 65, location: 'Dubai Desert' },
    { activity: 'Explore Old Dubai & Gold Souk', type: 'culture', cost: 0, location: 'Deira' },
    { activity: 'Luxury brunch at a 5-star hotel', type: 'food', cost: 120, location: 'Various' },
    { activity: 'Ski Dubai indoor skiing', type: 'adventure', cost: 80, location: 'Mall of the Emirates' },
    { activity: 'Palm Jumeirah monorail tour', type: 'sightseeing', cost: 15, location: 'Palm Jumeirah' },
    { activity: 'Abra ride across Dubai Creek', type: 'culture', cost: 2, location: 'Bur Dubai' },
    { activity: 'Skydiving over Palm Jumeirah', type: 'adventure', cost: 250, location: 'Palm Jumeirah' },
    { activity: 'Dubai Frame photo stop', type: 'sightseeing', cost: 20, location: 'Zabeel Park' },
    { activity: 'Spice Souk exploration', type: 'culture', cost: 0, location: 'Deira' },
    { activity: 'Yacht dinner cruise', type: 'relaxation', cost: 90, location: 'Dubai Marina' },
  ],
};

const DEFAULT_ACTIVITIES = [
  { activity: 'Explore the city center', type: 'sightseeing', cost: 10, location: 'City Center' },
  { activity: 'Visit local market', type: 'culture', cost: 15, location: 'Local Market' },
  { activity: 'Try local cuisine for lunch', type: 'food', cost: 20, location: 'Local Restaurant' },
  { activity: 'Museum or gallery visit', type: 'culture', cost: 15, location: 'City Museum' },
  { activity: 'Evening dinner at a recommended spot', type: 'food', cost: 35, location: 'Restaurant District' },
  { activity: 'Nature walk or park visit', type: 'relaxation', cost: 0, location: 'City Park' },
];

const DAY_THEMES = [
  'Arrival & City Orientation',
  'Cultural Immersion',
  'Adventure & Outdoors',
  'Food & Local Life',
  'Hidden Gems & Off the Beaten Path',
  'Relaxation & Wellness',
  'History & Architecture',
  'Departure Day',
];

function generateItinerary(params) {
  const { destination, duration, budget, budgetCategory, travelers, travelStyle, preferences, constraints, startDate } = params;

  const destKey = destination.toLowerCase().replace(/[\s,]+/g, '-');
  const activities = DESTINATION_ACTIVITIES[destKey] || DEFAULT_ACTIVITIES;
  const destInfo = destinations.find(d => d.id === destKey) || { name: destination };

  const dailyBudget = budget / duration;
  const perPersonDaily = dailyBudget / travelers;

  // Shuffle and distribute activities across days
  const shuffled = [...activities].sort(() => Math.random() - 0.5);
  const activitiesPerDay = Math.min(4, Math.ceil(shuffled.length / duration));

  const itinerary = [];
  let activityIndex = 0;
  let totalCost = 0;

  for (let day = 1; day <= duration; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day - 1);
    const themeIndex = day === 1 ? 0 : day === duration ? 7 : (day - 1) % (DAY_THEMES.length - 2) + 1;

    const dayActivities = [];
    const times = ['08:00', '10:30', '13:00', '15:30', '19:00'];
    const dayActivityPool = [];

    // Always include breakfast and dinner
    dayActivityPool.push({
      time: '08:00',
      activity: day === 1 ? 'Hotel check-in & orientation walk' : getBreakfast(destKey),
      type: day === 1 ? 'transport' : 'food',
      location: 'Hotel / Local Cafe',
      duration: day === 1 ? '2 hours' : '45 min',
      cost: day === 1 ? 0 : Math.round(perPersonDaily * 0.1 * travelers),
      notes: day === 1 ? 'Get oriented with the neighborhood' : 'Start the day with local flavors',
    });

    // Add main activities for the day
    for (let i = 0; i < activitiesPerDay - 1; i++) {
      if (activityIndex < shuffled.length) {
        const act = shuffled[activityIndex++];
        const actCost = budgetCategory === 'luxury' ? act.cost * 2 : budgetCategory === 'budget' ? Math.round(act.cost * 0.7) : act.cost;
        dayActivityPool.push({
          time: times[i + 1] || '14:00',
          activity: act.activity,
          type: act.type,
          location: act.location,
          duration: '2 hours',
          cost: actCost * travelers,
          notes: getActivityNote(act.type),
        });
      }
    }

    // Add evening meal
    dayActivityPool.push({
      time: '19:30',
      activity: day === duration ? 'Farewell dinner at a top-rated restaurant' : getEveningActivity(destKey, budgetCategory),
      type: 'food',
      location: 'Restaurant',
      duration: '1.5 hours',
      cost: Math.round(perPersonDaily * 0.2 * travelers),
      notes: day === duration ? 'Celebrate your last night!' : 'Enjoy the evening ambiance',
    });

    const dayEstimatedCost = dayActivityPool.reduce((sum, a) => sum + (a.cost || 0), 0);
    totalCost += dayEstimatedCost;

    itinerary.push({
      day,
      date: date.toISOString().split('T')[0],
      theme: DAY_THEMES[themeIndex],
      activities: dayActivityPool,
      accommodation: getAccommodation(budgetCategory, destInfo.name || destination),
      estimatedCost: dayEstimatedCost,
    });
  }

  return {
    destination: destInfo.name || destination,
    duration,
    travelers,
    budgetCategory,
    totalBudget: budget,
    totalEstimatedCost: totalCost,
    budgetBreakdown: {
      accommodation: Math.round(totalCost * 0.35),
      food: Math.round(totalCost * 0.25),
      activities: Math.round(totalCost * 0.25),
      transport: Math.round(totalCost * 0.15),
    },
    days: itinerary,
    tips: getTravelTips(destKey, budgetCategory, constraints),
    generatedAt: new Date().toISOString(),
  };
}

function getBreakfast(destKey) {
  const breakfasts = {
    bali: 'Breakfast at a jungle café with rice terrace views',
    paris: 'Café au lait & croissants at a local boulangerie',
    tokyo: 'Traditional Japanese breakfast set at a ryokan',
    'new-york': 'Bagel & lox at a classic NYC deli',
    santorini: 'Yogurt with honey & fresh fruit at the terrace',
    dubai: 'Arabic mezze breakfast with fresh juices',
  };
  return breakfasts[destKey] || 'Breakfast at a local café';
}

function getEveningActivity(destKey, budgetCategory) {
  const evenings = {
    bali: 'Seafood BBQ dinner on the beach',
    paris: 'Dinner at a cozy French bistro',
    tokyo: 'Ramen or sushi dinner in a local izakaya',
    'new-york': 'Rooftop bar with city views then dinner',
    santorini: 'Fresh grilled octopus by the caldera',
    dubai: 'Dinner with views of the Burj Khalifa light show',
  };
  return evenings[destKey] || 'Dinner at a recommended local restaurant';
}

function getAccommodation(budgetCategory, destination) {
  const options = {
    budget: `Budget hostel or guesthouse near ${destination} center`,
    moderate: `Comfortable 3-star hotel in central ${destination}`,
    luxury: `5-star luxury resort or boutique hotel in ${destination}`,
  };
  return options[budgetCategory] || options.moderate;
}

function getActivityNote(type) {
  const notes = {
    sightseeing: 'Book tickets online to skip queues',
    food: 'Make reservations for popular spots',
    adventure: 'Wear comfortable shoes and bring water',
    culture: 'Dress respectfully and follow local customs',
    relaxation: 'Arrive early for the best experience',
    transport: 'Keep your travel documents handy',
  };
  return notes[type] || '';
}

function getTravelTips(destKey, budgetCategory, constraints) {
  const generalTips = [
    'Keep digital copies of all important documents',
    'Purchase travel insurance before departure',
    'Notify your bank about international travel',
    'Download offline maps for the destination',
    'Learn a few phrases in the local language',
  ];
  const budgetTips = {
    budget: ['Use public transport whenever possible', 'Eat at local markets and street food stalls', 'Book accommodations well in advance'],
    moderate: ['Mix fine dining with local eateries', 'Consider city tourist cards for savings', 'Book popular attractions ahead'],
    luxury: ['Request early check-in and late check-out', 'Use concierge services for exclusive access', 'Consider private guided tours'],
  };
  return [...generalTips, ...(budgetTips[budgetCategory] || budgetTips.moderate)];
}

module.exports = { generateItinerary };
