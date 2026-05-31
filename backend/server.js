// Main application entry point.
// This server starts the Express API, connects to MongoDB when available,
// and wires middleware, routes, and centralized error handling.

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDatabase = require('./config/database');
const routes = require('./routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Security and HTTP middleware.
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Register all API routes.
app.use('/api', routes);

// Ensure missing routes return a clean 404 response.
app.use(notFound);

// Centralized error handling middleware.
app.use(errorHandler);

// Connect to the database if a connection string is configured.
connectDatabase();

app.listen(PORT, () => {
  console.log(`[server] Backend running on http://localhost:${PORT}`);
});
