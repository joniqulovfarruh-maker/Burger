// Health check controller.

const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Burger Max backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
};

module.exports = {
  getHealthStatus
};
