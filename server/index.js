const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nodipath';
console.log(`Connecting to database at: ${mongoUri}`);

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    console.log('MongoDB database connected successfully! ✅');
  })
  .catch((err) => {
    console.log('⚠️ MongoDB connection failed. Switching to local JSON-file database engine...');
    global.useLocalJSONDb = true;
  });

// Middlewares
app.use(cors({
  origin: '*',
  credentials: true
}));

// Configure helmet with relaxed rules for local testing and iframe maps/images
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from server/public if needed (e.g. uploaded media)
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Mount API Routes
app.use('/api/destinations', require('./routes/destinations'));
app.use('/api/tours', require('./routes/tours'));
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/inquiries', require('./routes/inquiries'));
app.use('/api/newsletter', require('./routes/newsletter'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/admin', require('./routes/admin'));

// Base API route
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to the NodíPath (নদীপথ) Premium API Gateway.',
    version: '1.0.0',
    dbMode: global.useLocalJSONDb ? 'Local JSON-File persistent storage' : 'MongoDB cluster'
  });
});

// Production Static Serving Links
const frontendBuildPath = path.join(__dirname, '../nodipath-frontend/dist');
app.use(express.static(frontendBuildPath));

// Catch-all route to serve React i18n client index
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.stack);
  res.status(500).json({
    message: 'An unexpected error occurred on the NodíPath server.',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`🚀 NodíPath API Server is active on port: ${PORT}`);
  console.log(`Running in [${process.env.NODE_ENV || 'development'}] mode.`);
});
