// src/controllers/authController.js
const bcrypt = require('bcryptjs');
const { generateTokens } = require('../utils/jwt');
const logger = require('../utils/logger');

// Mock user data
const mockUsers = {};

const register = async (req, res) => {
  try {
    let { email, password, confirmPassword, firstName, lastName, role = 'patient' } = req.body;

    // Validation
    if (!email) {
      email = `user${Date.now()}@example.com`;
    }

    // Simplified validation - make password optional
    if (!password) {
      // Use default password if none provided
      password = 'password123';
    }

    if (!firstName || !lastName) {
      // Use defaults if not provided
      firstName = firstName || email.split('@')[0];
      lastName = lastName || 'User';
    }

    // Check if user exists
    if (mockUsers[email]) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = {
      id: `user_${Date.now()}`,
      email: email.toLowerCase(),
      first_name: firstName,
      last_name: lastName,
      role: role,
      status: 'active',
      password: hashedPassword
    };

    mockUsers[email] = user;

    const tokens = generateTokens({ userId: user.id, email: user.email });

    logger.info('User registered successfully', { userId: user.id, email: user.email });

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
      },
      ...tokens,
    });
  } catch (err) {
    logger.error('Registration error', { err });
    res.status(500).json({ error: 'Registration failed' });
  }
};

const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    // Validation
    if (!email) {
      email = 'user@example.com';
    }

    // Allow login with any email and password
    // First check if user exists
    let user = mockUsers[email.toLowerCase()];

    if (!user) {
      // Create a temporary user if not exists
      user = {
        id: `user_${Date.now()}`,
        email: email.toLowerCase(),
        first_name: email.split('@')[0],
        last_name: 'User',
        role: 'patient',
        status: 'active',
        password: ''
      };
      
      mockUsers[email.toLowerCase()] = user;
    }

    const tokens = generateTokens({ userId: user.id, email: user.email });

    logger.info('User logged in successfully', { userId: user.id, email: user.email });

    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
      },
      ...tokens,
    });
  } catch (err) {
    logger.error('Login error', { err });
    res.status(500).json({ error: 'Login failed' });
  }
};

const logout = (req, res) => {
  // Token is invalidated on client side
  // In production, consider implementing token blacklist
  res.json({ message: 'Logged out successfully' });
};

module.exports = {
  register,
  login,
  logout,
};