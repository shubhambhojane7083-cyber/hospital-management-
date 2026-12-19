// src/controllers/appointmentController.js
const logger = require('../utils/logger');

// Mock data for appointments
let mockAppointments = [];
let nextAppointmentId = 1;

const createAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reason } = req.body;
    const patientId = req.user.userId;

    // Validation
    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ error: 'Doctor ID, date, and time required' });
    }

    // Create appointment
    const appointment = {
      id: nextAppointmentId++,
      patientId,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason: reason || null,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    mockAppointments.push(appointment);

    logger.info('Appointment created', { appointmentId: appointment.id, patientId, doctorId });

    res.status(201).json({
      appointment: {
        id: appointment.id,
        doctorId: appointment.doctorId,
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        reason: appointment.reason,
        status: appointment.status,
        createdAt: appointment.createdAt,
      },
    });
  } catch (err) {
    logger.error('Create appointment error', { err });
    res.status(500).json({ error: 'Failed to create appointment' });
  }
};

const getAppointments = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    let filteredAppointments = [...mockAppointments];

    // Filter by user role
    if (userRole === 'patient') {
      filteredAppointments = filteredAppointments.filter(a => a.patientId === userId);
    } else if (userRole === 'doctor') {
      filteredAppointments = filteredAppointments.filter(a => a.doctorId === userId);
    }

    // Filter by status
    if (status) {
      filteredAppointments = filteredAppointments.filter(a => a.status === status);
    }

    // Pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedAppointments = filteredAppointments.slice(startIndex, endIndex);

    res.json({
      appointments: paginatedAppointments.map((appointment) => ({
        id: appointment.id,
        patientId: appointment.patientId,
        doctorId: appointment.doctorId,
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        reason: appointment.reason,
        status: appointment.status,
        createdAt: appointment.createdAt,
      })),
      page: parseInt(page),
      limit: parseInt(limit),
      total: filteredAppointments.length
    });
  } catch (err) {
    logger.error('Get appointments error', { err });
    res.status(500).json({ error: 'Failed to retrieve appointments' });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { appointmentDate, appointmentTime } = req.body;
    const userId = req.user.userId;

    // Find appointment
    const appointmentIndex = mockAppointments.findIndex(a => a.id == id);
    
    if (appointmentIndex === -1) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    const appointment = mockAppointments[appointmentIndex];

    // Check authorization
    if (appointment.patientId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    if (appointment.status !== 'scheduled') {
      return res.status(400).json({ error: 'Can only reschedule scheduled appointments' });
    }

    // Update appointment
    mockAppointments[appointmentIndex] = {
      ...appointment,
      appointmentDate,
      appointmentTime,
      updatedAt: new Date().toISOString()
    };

    logger.info('Appointment rescheduled', { appointmentId: id, userId });

    res.json({ appointment: mockAppointments[appointmentIndex] });
  } catch (err) {
    logger.error('Update appointment error', { err });
    res.status(500).json({ error: 'Failed to update appointment' });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Find appointment
    const appointmentIndex = mockAppointments.findIndex(a => a.id == id);
    
    if (appointmentIndex === -1) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    const appointment = mockAppointments[appointmentIndex];

    // Check authorization
    if (appointment.patientId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    if (appointment.status !== 'scheduled') {
      return res.status(400).json({ error: 'Can only cancel scheduled appointments' });
    }

    // Cancel appointment
    mockAppointments[appointmentIndex] = {
      ...appointment,
      status: 'cancelled',
      updatedAt: new Date().toISOString()
    };

    logger.info('Appointment cancelled', { appointmentId: id, userId });

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (err) {
    logger.error('Cancel appointment error', { err });
    res.status(500).json({ error: 'Failed to cancel appointment' });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointment,
  cancelAppointment,
};