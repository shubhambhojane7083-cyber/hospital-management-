// src/utils/jwt.js
const jwt = require('jsonwebtoken');
const logger = require('./logger');

const generateTokens = (payload) => {
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || '30d',
  });

  return { accessToken, refreshToken };
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    logger.error('Token verification failed', { err: err.message });
    return null;
  }
};

const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (err) {
    logger.error('Token decode failed', { err: err.message });
    return null;
  }
};

module.exports = {
  generateTokens,
  verifyToken,
  decodeToken,
};
