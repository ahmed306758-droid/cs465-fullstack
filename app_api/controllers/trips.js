const Trip = require('../models/travlr');

// GET /api/trips - retrieve all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();

    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }

    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error retrieving trips:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/trips/:tripCode - retrieve one trip
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      code: req.params.tripCode
    }).exec();

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    console.error('Error finding trip:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};