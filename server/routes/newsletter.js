const express = require('express');
const router = express.Router();
const NewsletterSubscriber = require('../models/NewsletterSubscriber');

// @route   POST /api/newsletter
// @desc    Subscribe to newsletter
router.post('/', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ message: 'Email address is required.' });
    }

    const existing = await NewsletterSubscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.active) {
        return res.status(400).json({ message: 'This email is already subscribed to our newsletter.' });
      } else {
        // Reactivate subscription
        existing.active = true;
        await NewsletterSubscriber.findByIdAndUpdate(existing._id, existing);
        return res.json({ message: 'Subscription successfully reactivated! Welcome back.' });
      }
    }

    await NewsletterSubscriber.create({ email: email.toLowerCase() });
    res.status(201).json({ message: 'Successfully subscribed to NodíPath newsletter! Welcome aboard.' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering subscriber.', error: error.message });
  }
});

module.exports = router;
