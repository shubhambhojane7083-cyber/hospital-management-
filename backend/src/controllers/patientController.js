// src/controllers/patientController.js
const logger = require('../utils/logger');

// Mock data for patients
const mockPatients = {};
const mockMedicalNotes = {};

const getPatientProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Authorization check
    if (id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // Return mock patient data
    const patient = mockPatients[id] || {
      id: id,
      email: `${id}@example.com`,
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+1-555-0101',
      dateOfBirth: '1990-01-01',
      gender: 'M',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
    };

    res.json({
      id: patient.id,
      email: patient.email,
      firstName: patient.firstName,
      lastName: patient.lastName,
      phoneNumber: patient.phoneNumber,
      dateOfBirth: patient.dateOfBirth,
      gender: patient.gender,
      address: patient.address,
      city: patient.city,
      state: patient.state,
      postalCode: patient.postalCode,
    });
  } catch (err) {
    logger.error('Get patient profile error', { err });
    res.status(500).json({ error: 'Failed to retrieve patient profile' });
  }
};

const updatePatientProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const { phoneNumber, dateOfBirth, gender, address, city, state, postalCode } = req.body;

    // Authorization check
    if (id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // Update or create patient record
    mockPatients[id] = {
      id: id,
      email: `${id}@example.com`,
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: phoneNumber || '+1-555-0101',
      dateOfBirth: dateOfBirth || '1990-01-01',
      gender: gender || 'M',
      address: address || '123 Main St',
      city: city || 'New York',
      state: state || 'NY',
      postalCode: postalCode || '10001',
    };

    logger.info('Patient profile updated', { patientId: id });

    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    logger.error('Update patient profile error', { err });
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

const getMedicalNotes = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Authorization check
    if (id !== userId && req.user.role !== 'admin' && req.user.role !== 'doctor') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // Return mock medical notes
    const notes = mockMedicalNotes[id] || [];

    res.json({
      notes: notes.map((note) => ({
        id: note.id,
        doctorId: note.doctorId,
        appointmentId: note.appointmentId,
        notes: note.notes,
        createdAt: note.createdAt,
      })),
    });
  } catch (err) {
    logger.error('Get medical notes error', { err });
    res.status(500).json({ error: 'Failed to retrieve medical notes' });
  }
};

const addMedicalNote = async (req, res) => {
  try {
    const { patientId, appointmentId, notes } = req.body;
    const doctorId = req.user.userId;

    // Only doctors can add notes
    if (req.user.role !== 'doctor' && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    if (!patientId || !notes) {
      return res.status(400).json({ error: 'Patient ID and notes required' });
    }

    // Create mock note
    const note = {
      id: Date.now().toString(),
      doctorId: doctorId,
      patientId: patientId,
      appointmentId: appointmentId || null,
      notes: notes,
      createdAt: new Date().toISOString(),
    };

    // Add to mock data
    if (!mockMedicalNotes[patientId]) {
      mockMedicalNotes[patientId] = [];
    }
    mockMedicalNotes[patientId].push(note);

    logger.info('Medical note added', { noteId: note.id, patientId });

    res.status(201).json({ note });
  } catch (err) {
    logger.error('Add medical note error', { err });
    res.status(500).json({ error: 'Failed to add medical note' });
  }
};

module.exports = {
  getPatientProfile,
  updatePatientProfile,
  getMedicalNotes,
  addMedicalNote,
};