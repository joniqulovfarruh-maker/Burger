// Authentication service.
// This layer simulates the auth workflow until real token or database logic is added.

const registerUser = async (payload) => {
  if (!payload.email || !payload.password) {
    const error = new Error('Email and password are required');
    error.statusCode = 400;
    throw error;
  }

  return {
    id: 'user-demo-001',
    email: payload.email,
    message: 'User registration placeholder completed'
  };
};

const loginUser = async (payload) => {
  if (!payload.email || !payload.password) {
    const error = new Error('Email and password are required');
    error.statusCode = 400;
    throw error;
  }

  return {
    token: 'demo.jwt.token',
    email: payload.email,
    message: 'Login placeholder completed'
  };
};

module.exports = {
  registerUser,
  loginUser
};
