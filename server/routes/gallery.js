const express = require('express');
const router = express.Router();
const GalleryImage = require('../models/GalleryImage');

// @route   GET /api/gallery
// @desc    Get all gallery images, optionally filter by destination
router.get('/', async (req, res) => {
  try {
    const { destination } = req.query;
    const filter = {};
    
    if (destination) {
      filter.destination = new RegExp(destination, 'i');
    }
    
    const images = await GalleryImage.find(filter).sort({ order: 1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving gallery photography.', error: error.message });
  }
});

module.exports = router;
