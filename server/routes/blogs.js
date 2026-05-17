const express = require('express');
const router = express.Router();
const BlogPost = require('../models/BlogPost');

// @route   GET /api/blogs
// @desc    Get all published blog posts
router.get('/', async (req, res) => {
  try {
    const posts = await BlogPost.find({ published: true }).sort({ publishedAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving blog articles.', error: error.message });
  }
});

// @route   GET /api/blogs/:slug
// @desc    Get a single blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug });
    if (!post) {
      return res.status(404).json({ message: 'Blog article not found.' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving blog article details.', error: error.message });
  }
});

module.exports = router;
