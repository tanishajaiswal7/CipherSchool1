require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const projectRoutes = require('./routes/projectRoutes');

const app = express();

// Configure CORS using environment variable; default to allow all for local dev
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
app.use(cors({
  origin: CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.options('*', cors());

app.use(express.json({ limit: '5mb' }));

app.use('/api/projects', projectRoutes);

// Root health check
app.get('/', (req, res) => res.send('CipherStudio Backend Running!'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || '';

async function connectDb(uri) {
  if (!uri || uri.includes('<')) {
    console.warn('No valid MongoDB URI provided; running without DB persistence.');
    return null;
  }
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');
    return mongoose.connection;
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    return null;
  }
}

async function start() {
  try {
    await connectDb(MONGO_URI);

    const server = app.listen(PORT, () => {
      console.log(`CipherStudio backend running on http://localhost:${PORT}`);
    });

    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('SIGINT received, shutting down');
      server.close(() => process.exit(0));
    });
    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down');
      server.close(() => process.exit(0));
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
