const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const newsletterSubscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now },
  active: { type: Boolean, default: true }
}, { timestamps: true });

const MongooseNewsletterSubscriber = mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema);
module.exports = getModel('NewsletterSubscriber', MongooseNewsletterSubscriber);
