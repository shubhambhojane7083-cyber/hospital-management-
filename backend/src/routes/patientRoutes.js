// src/routes/patientRoutes.js
const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const patientController = require('../controllers/patientController');

const router = express.Router();

/**
 * @swagger
 * /api/patients/{id}:
 *   get:
 *     summary: Get patient profile
 *     tags: [Patients]
 *     security:
 *       - BearerAuth: []
 */
router.get('/:id', authenticate, patientController.getPatientProfile);

/**
 * @swagger
 * /api/patients/{id}:
 *   patch:
 *     summary: Update patient profile
 *     tags: [Patients]
 *     security:
 *       - BearerAuth: []
 */
router.patch('/:id', authenticate, patientController.updatePatientProfile);

/**
 * @swagger
 * /api/patients/{id}/medical-notes:
 *   get:
 *     summary: Get patient's medical notes
 *     tags: [Patients]
 *     security:
 *       - BearerAuth: []
 */
router.get('/:id/medical-notes', authenticate, patientController.getMedicalNotes);

/**
 * @swagger
 * /api/patients/medical-notes:
 *   post:
 *     summary: Add medical note
 *     tags: [Patients]
 *     security:
 *       - BearerAuth: []
 */
router.post('/:id/medical-notes', authenticate, authorize('doctor', 'admin'), patientController.addMedicalNote);

module.exports = router;
