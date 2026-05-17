const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');

// @route   GET /api/tours
// @desc    Get all tours with advanced filters (AND logic)
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, duration, maxPrice, season } = req.query;
    const filter = { published: true };

    if (category) {
      filter.category = category;
    }
    
    if (difficulty) {
      filter.difficulty = difficulty;
    }
    
    if (duration) {
      if (duration === 'short') {
        filter.duration = { $lte: 3 };
      } else if (duration === 'medium') {
        filter.duration = { $gte: 4, $lte: 7 };
      } else if (duration === 'long') {
        filter.duration = { $gte: 8 };
      }
    }
    
    if (maxPrice) {
      filter.priceFrom = { $lte: parseInt(maxPrice) };
    }
    
    if (season) {
      filter.bestSeasons = { $in: [season] };
    }

    const tours = await Tour.find(filter);
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving tours catalog.', error: error.message });
  }
});

// @route   GET /api/tours/featured
// @desc    Get featured tours
router.get('/featured', async (req, res) => {
  try {
    const featuredTours = await Tour.find({ featured: true, published: true }).limit(3);
    res.json(featuredTours);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving featured tours.', error: error.message });
  }
});

// @route   GET /api/tours/:slug
// @desc    Get a single tour by slug
router.get('/:slug', async (req, res) => {
  try {
    const tour = await Tour.findOne({ slug: req.params.slug });
    if (!tour) {
      return res.status(404).json({ message: 'Tour package not found.' });
    }
    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving tour details.', error: error.message });
  }
});

// @route   POST /api/tours/:slug/reviews
// @desc    Submit a review for a specific tour
router.post('/:slug/reviews', async (req, res) => {
  try {
    const { name, country, rating, text } = req.body;
    
    if (!name || !rating || !text) {
      return res.status(400).json({ message: 'Name, rating, and review text are required.' });
    }
    
    const tour = await Tour.findOne({ slug: req.params.slug });
    if (!tour) {
      return res.status(404).json({ message: 'Tour package not found.' });
    }
    
    const newReview = {
      name,
      country: country || 'Explorer 🗺️',
      rating: parseInt(rating),
      text,
      date: new Date()
    };
    
    // Push new review
    tour.reviews = tour.reviews || [];
    tour.reviews.push(newReview);
    
    // Average rating recalculation logic (for both MongoDB Mongoose pre-save or JSON fallback)
    const sum = tour.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    tour.averageRating = Math.round((sum / tour.reviews.length) * 10) / 10;
    tour.reviewCount = tour.reviews.length;
    
    // Save tour updates
    if (global.useLocalJSONDb) {
      await Tour.findByIdAndUpdate(tour._id, tour);
    } else {
      await tour.save();
    }
    
    res.status(201).json({ message: 'Review submitted successfully!', reviews: tour.reviews, averageRating: tour.averageRating });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting review.', error: error.message });
  }
});

module.exports = router;
