const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');

// @route   GET /api/destinations
// @desc    Get all destinations
router.get('/', async (req, res) => {
  try {
    const destinations = await Destination.find({ published: true });
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving destinations.', error: error.message });
  }
});

// @route   GET /api/destinations/:slug
// @desc    Get destination by slug
router.get('/:slug', async (req, res) => {
  try {
    const destination = await Destination.findOne({ slug: req.params.slug });
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found.' });
    }
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving destination details.', error: error.message });
  }
});

module.exports = router;
