const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const auth = require('../middleware/auth');
const Admin = require('../models/Admin');
const Tour = require('../models/Tour');
const BlogPost = require('../models/BlogPost');
const Inquiry = require('../models/Inquiry');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');

// Helper to generate slug dynamically if needed
function makeSlug(text) {
  return text.toString().toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start
    .replace(/-+$/, '');            // Trim - from end
}

// @route   POST /api/admin/login
// @desc    Authenticate administrator and return JWT
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid administrative email or password.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid administrative email or password.' });
    }

    // Generate JWT
    const jwtSecret = process.env.JWT_SECRET || 'nodipath_secret_key_123';
    const token = jwt.sign(
      { adminId: admin._id, email: admin.email },
      jwtSecret,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      email: admin.email
    });
  } catch (error) {
    res.status(500).json({ message: 'Server login error.', error: error.message });
  }
});

// ======================================================================
// PROTECTED ROUTES BELOW (REQUIRES JWT MIDDLEWARE)
// ======================================================================

// @route   GET /api/admin/stats
// @desc    Retrieve analytical metrics summary
router.get('/stats', auth, async (req, res) => {
  try {
    const toursCount = await Tour.countDocuments({});
    const blogsCount = await BlogPost.countDocuments({});
    const inquiriesCount = await Inquiry.countDocuments({});
    
    // Support count for newsletter
    const subscribersCount = await NewsletterSubscriber.countDocuments({ active: true });
    
    // Calculate pending inquiries
    const newInquiriesCount = await Inquiry.countDocuments({ status: 'new' });

    res.json({
      tours: toursCount,
      blogs: blogsCount,
      inquiries: inquiriesCount,
      activeSubscribers: subscribersCount,
      newInquiries: newInquiriesCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Error compiling dashboard analytics stats.', error: error.message });
  }
});

// @route   GET /api/admin/inquiries
// @desc    Retrieve list of all booking inquiries
router.get('/inquiries', auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find({}).sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving inquiries list.', error: error.message });
  }
});

// @route   PUT /api/admin/inquiries/:id
// @desc    Update inquiry operational status
router.put('/inquiries/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status || !['new', 'contacted', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Valid operational status is required.' });
    }

    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedInquiry) {
      return res.status(404).json({ message: 'Inquiry record not found.' });
    }

    res.json({ message: 'Inquiry status updated successfully!', inquiry: updatedInquiry });
  } catch (error) {
    res.status(500).json({ message: 'Error updating inquiry status.', error: error.message });
  }
});

// @route   GET /api/admin/tours
// @desc    Retrieve all tours (published and drafts)
router.get('/tours', auth, async (req, res) => {
  try {
    const tours = await Tour.find({}).sort({ createdAt: -1 });
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving tours dataset.', error: error.message });
  }
});

// @route   POST /api/admin/tours
// @desc    Create a new tour package
router.post('/tours', auth, async (req, res) => {
  try {
    const tourData = req.body;
    if (!tourData.name || !tourData.destination || !tourData.priceFrom || !tourData.category) {
      return res.status(400).json({ message: 'Tour name, destination region, base price, and category are required.' });
    }

    // Force unique slug
    if (!tourData.slug) {
      tourData.slug = makeSlug(tourData.name);
    }
    
    // Check if slug exists
    const existing = await Tour.findOne({ slug: tourData.slug });
    if (existing) {
      tourData.slug = `${tourData.slug}-${Math.floor(Math.random() * 1000)}`;
    }

    const newTour = await Tour.create(tourData);
    res.status(201).json({ message: 'Tour package successfully created!', tour: newTour });
  } catch (error) {
    res.status(500).json({ message: 'Error creating tour package.', error: error.message });
  }
});

// @route   PUT /api/admin/tours/:id
// @desc    Modify an existing tour package
router.put('/tours/:id', auth, async (req, res) => {
  try {
    const tourData = req.body;
    
    if (tourData.name && !tourData.slug) {
      tourData.slug = makeSlug(tourData.name);
    }

    const updatedTour = await Tour.findByIdAndUpdate(
      req.params.id,
      tourData,
      { new: true }
    );

    if (!updatedTour) {
      return res.status(404).json({ message: 'Tour package record not found.' });
    }

    res.json({ message: 'Tour package successfully modified!', tour: updatedTour });
  } catch (error) {
    res.status(500).json({ message: 'Error updating tour package.', error: error.message });
  }
});

// @route   DELETE /api/admin/tours/:id
// @desc    Delete a tour package
router.delete('/tours/:id', auth, async (req, res) => {
  try {
    const deletedTour = await Tour.findByIdAndDelete(req.params.id);
    if (!deletedTour) {
      return res.status(404).json({ message: 'Tour package record not found.' });
    }
    res.json({ message: 'Tour package successfully deleted.', tour: deletedTour });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting tour package.', error: error.message });
  }
});

// @route   GET /api/admin/blogs
// @desc    Retrieve all blogs (published and drafts)
router.get('/blogs', auth, async (req, res) => {
  try {
    const blogs = await BlogPost.find({}).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving blog entries.', error: error.message });
  }
});

// @route   POST /api/admin/blogs
// @desc    Create a new blog article
router.post('/blogs', auth, async (req, res) => {
  try {
    const blogData = req.body;
    if (!blogData.title || !blogData.content || !blogData.excerpt || !blogData.coverImage) {
      return res.status(400).json({ message: 'Blog title, markdown content, summary excerpt, and cover image are required.' });
    }

    if (!blogData.slug) {
      blogData.slug = makeSlug(blogData.title);
    }

    const existing = await BlogPost.findOne({ slug: blogData.slug });
    if (existing) {
      blogData.slug = `${blogData.slug}-${Math.floor(Math.random() * 1000)}`;
    }

    const newBlog = await BlogPost.create(blogData);
    res.status(201).json({ message: 'Blog article successfully created!', blog: newBlog });
  } catch (error) {
    res.status(500).json({ message: 'Error creating blog article.', error: error.message });
  }
});

// @route   PUT /api/admin/blogs/:id
// @desc    Modify an existing blog article
router.put('/blogs/:id', auth, async (req, res) => {
  try {
    const blogData = req.body;
    
    if (blogData.title && !blogData.slug) {
      blogData.slug = makeSlug(blogData.title);
    }

    const updatedBlog = await BlogPost.findByIdAndUpdate(
      req.params.id,
      blogData,
      { new: true }
    );

    if (!updatedBlog) {
      return res.status(404).json({ message: 'Blog article record not found.' });
    }

    res.json({ message: 'Blog article successfully modified!', blog: updatedBlog });
  } catch (error) {
    res.status(500).json({ message: 'Error updating blog article.', error: error.message });
  }
});

// @route   DELETE /api/admin/blogs/:id
// @desc    Delete a blog article
router.delete('/blogs/:id', auth, async (req, res) => {
  try {
    const deletedBlog = await BlogPost.findByIdAndDelete(req.params.id);
    if (!deletedBlog) {
      return res.status(404).json({ message: 'Blog article record not found.' });
    }
    res.json({ message: 'Blog article successfully deleted.', blog: deletedBlog });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting blog article.', error: error.message });
  }
});

// @route   GET /api/admin/subscribers
// @desc    Retrieve active newsletter subscribers list
router.get('/subscribers', auth, async (req, res) => {
  try {
    const subscribers = await NewsletterSubscriber.find({ active: true }).sort({ createdAt: -1 });
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving subscribers dataset.', error: error.message });
  }
});

module.exports = router;
