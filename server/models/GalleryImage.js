const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const galleryImageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  destination: { type: String, required: true },
  caption: { type: String },
  photographer: { type: String, default: "NodíPath Explorer" },
  order: { type: Number, default: 0 }
}, { timestamps: true });

const MongooseGalleryImage = mongoose.model('GalleryImage', galleryImageSchema);
module.exports = getModel('GalleryImage', MongooseGalleryImage);
