const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const destinationSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  region: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String, required: true },
  coverImage: { type: String, required: true },
  gallery: [{ type: String }],
  highlights: [{ type: String }],
  quickFacts: {
    area: { type: String },
    distanceFromDhaka: { type: String },
    bestTime: { type: String }
  },
  mapCoordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  published: { type: Boolean, default: true }
}, { timestamps: true });

const MongooseDestination = mongoose.model('Destination', destinationSchema);
module.exports = getModel('Destination', MongooseDestination);
