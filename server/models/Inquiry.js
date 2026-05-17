const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const inquirySchema = new mongoose.Schema({
  referenceId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  destinationInterest: { type: String, required: true },
  tourSlug: { type: String },
  tripDates: {
    from: { type: Date, required: true },
    to: { type: Date, required: true }
  },
  groupSize: { type: Number, required: true },
  specialRequests: { type: String },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'confirmed', 'cancelled'], 
    default: 'new' 
  }
}, { timestamps: true });

const MongooseInquiry = mongoose.model('Inquiry', inquirySchema);
module.exports = getModel('Inquiry', MongooseInquiry);
