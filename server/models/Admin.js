const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true }
}, { timestamps: true });

const MongooseAdmin = mongoose.model('Admin', adminSchema);
module.exports = getModel('Admin', MongooseAdmin);
