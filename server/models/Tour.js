const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const tourSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  destination: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['adventure', 'wildlife', 'beach', 'cultural', 'river', 'corporate'],
    required: true 
  },
  duration: { type: Number, required: true },
  groupSizeMin: { type: Number, required: true },
  groupSizeMax: { type: Number, required: true },
  difficulty: { type: String, enum: ['easy', 'moderate', 'hard'], required: true },
  priceFrom: { type: Number, required: true },
  coverImage: { type: String, required: true },
  gallery: [{ type: String }],
  highlights: [{ type: String }],
  itinerary: [{
    day: { type: Number },
    title: { type: String },
    description: { type: String },
    meals: { type: String },
    accommodation: { type: String }
  }],
  included: [{ type: String }],
  notIncluded: [{ type: String }],
  bestSeasons: [{ type: String, enum: ['winter', 'summer', 'monsoon'] }],
  availability: [{
    month: { type: Number },
    status: { type: String, enum: ['available', 'limited', 'closed'] }
  }],
  reviews: [{
    name: { type: String },
    country: { type: String },
    rating: { type: Number, min: 1, max: 5 },
    text: { type: String },
    date: { type: Date, default: Date.now }
  }],
  averageRating: { type: Number, default: 4.8 },
  reviewCount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true }
}, { timestamps: true });

tourSchema.pre('save', function(next) {
  if (this.reviews && this.reviews.length > 0) {
    const sum = this.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    this.averageRating = Math.round((sum / this.reviews.length) * 10) / 10;
    this.reviewCount = this.reviews.length;
  } else {
    this.averageRating = 4.8;
    this.reviewCount = 0;
  }
  next();
});

const MongooseTour = mongoose.model('Tour', tourSchema);
module.exports = getModel('Tour', MongooseTour);
