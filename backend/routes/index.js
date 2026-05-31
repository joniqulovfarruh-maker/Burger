// Aggregate application routes.
// Keeping route registration centralized makes the API easy to extend.

const express = require('express');

const healthRoutes = require('./healthRoutes');
const menuRoutes = require('./menuRoutes');
const authRoutes = require('./authRoutes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/menu', menuRoutes);
router.use('/auth', authRoutes);

module.exports = router;
