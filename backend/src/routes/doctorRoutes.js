// src/routes/doctorRoutes.js
const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const doctorController = require('../controllers/doctorController');

const router = express.Router();

/**
 * @swagger
 * /api/doctors:
 *   get:
 *     summary: List all doctors
 *     tags: [Doctors]
 *     parameters:
 *       - in: query
 *         name: specialty
 *         schema: { type: string }
 *       - in: query
 *         name: availabilityDate
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 */
router.get('/', doctorController.getDoctors);

/**
 * @swagger
 * /api/doctors/{id}:
 *   get:
 *     summary: Get doctor details
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 */
router.get('/:id', doctorController.getDoctorById);

/**
 * @swagger
 * /api/doctors/{id}/availability:
 *   get:
 *     summary: Get doctor's availability
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: date
 *         schema: { type: string, format: date }
 */
router.get('/:id/availability', doctorController.getDoctorAvailability);

/**
 * @swagger
 * /api/doctors/{id}/availability:
 *   put:
 *     summary: Update doctor's availability
 *     tags: [Doctors]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 */
router.put('/:id/availability', authenticate, authorize('doctor', 'admin'), doctorController.updateDoctorAvailability);

module.exports = router;
