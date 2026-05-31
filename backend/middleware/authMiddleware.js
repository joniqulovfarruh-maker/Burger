// Authentication middleware placeholder.

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token is required'
    });
  }

  // In production, validate JWT here.
  req.user = { id: 'demo-user', role: 'customer' };
  next();
};

module.exports = authMiddleware;
