const mongoose = require('mongoose');
const getModel = require('./modelProvider');

const blogPostSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }],
  readTime: { type: Number, required: true },
  published: { type: Boolean, default: true },
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true });

const MongooseBlogPost = mongoose.model('BlogPost', blogPostSchema);
module.exports = getModel('BlogPost', MongooseBlogPost);
