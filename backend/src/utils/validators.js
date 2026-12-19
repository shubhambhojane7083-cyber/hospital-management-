// src/utils/validators.js
const validator = require('validator');

const validateEmail = (email) => {
  return validator.isEmail(email);
};

const validatePassword = (password) => {
  // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

const validatePhoneNumber = (phone) => {
  return validator.isMobilePhone(phone, 'any');
};

const sanitizeString = (str) => {
  return validator.escape(str.trim());
};

const validateAppointmentDate = (date) => {
  const appointmentDate = new Date(date);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return appointmentDate >= now && appointmentDate <= new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000); // 90 days in future
};

const validatePagination = (page, limit) => {
  const p = parseInt(page) || 1;
  const l = parseInt(limit) || 10;
  return {
    page: Math.max(1, p),
    limit: Math.min(100, Math.max(1, l)), // Max 100 per page
  };
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  sanitizeString,
  validateAppointmentDate,
  validatePagination,
};
