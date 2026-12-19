// src/routes/adminRoutes.js
const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

const router = express.Router();

/**
 * @swagger
 * /api/admin/analytics:
 *   get:
 *     summary: Get system analytics
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 */
router.get('/analytics', authenticate, authorize('admin'), adminController.getAnalytics);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 */
router.get('/users', authenticate, authorize('admin'), adminController.getAllUsers);

/**
 * @swagger
 * /api/admin/appointments:
 *   get:
 *     summary: Get all appointments
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 */
router.get('/appointments', authenticate, authorize('admin'), adminController.getAllAppointments);

module.exports = router;
