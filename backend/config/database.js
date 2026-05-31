// Database connection helper.
// The application continues even without MongoDB configured so local development
// can run with mock responses while the connection is being prepared.

const mongoose = require('mongoose');

const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn('[database] MONGO_URI is not configured. Skipping database connection.');
    return null;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('[database] MongoDB connection established.');
    return mongoose.connection;
  } catch (error) {
    console.error('[database] Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDatabase;
