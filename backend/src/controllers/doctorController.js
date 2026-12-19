// src/controllers/doctorController.js
const logger = require('../utils/logger');

// Mock data for demonstration
const mockDoctors = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'dr.sarah.johnson@hospital.com',
    specialty: 'General Practice',
    licenseNumber: 'LIC-001-CA',
    experienceYears: 12,
    bio: 'Experienced general practitioner with focus on preventive care'
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'dr.michael.brown@hospital.com',
    specialty: 'Cardiology',
    licenseNumber: 'LIC-002-CA',
    experienceYears: 15,
    bio: 'Specialist in heart and cardiovascular diseases'
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'dr.emily.davis@hospital.com',
    specialty: 'Pediatrics',
    licenseNumber: 'LIC-003-CA',
    experienceYears: 10,
    bio: 'Child specialist with expertise in pediatric care'
  },
  {
    id: '4',
    firstName: 'James',
    lastName: 'Miller',
    email: 'dr.james.miller@hospital.com',
    specialty: 'Orthopedics',
    licenseNumber: 'LIC-004-CA',
    experienceYears: 18,
    bio: 'Orthopedic surgeon specializing in joint and bone health'
  }
];

const mockAvailability = [
  { doctorId: '1', date: '2025-12-05', slot: '09:00' },
  { doctorId: '1', date: '2025-12-05', slot: '10:00' },
  { doctorId: '1', date: '2025-12-05', slot: '11:00' },
  { doctorId: '1', date: '2025-12-05', slot: '14:00' },
  { doctorId: '1', date: '2025-12-05', slot: '15:00' },
  { doctorId: '2', date: '2025-12-05', slot: '10:00' },
  { doctorId: '2', date: '2025-12-05', slot: '11:00' },
  { doctorId: '2', date: '2025-12-05', slot: '13:00' },
  { doctorId: '2', date: '2025-12-05', slot: '14:00' },
  { doctorId: '2', date: '2025-12-05', slot: '16:00' }
];

const getDoctors = async (req, res) => {
  try {
    const { specialty, availabilityDate, page = 1, limit = 10, search } = req.query;

    let filteredDoctors = [...mockDoctors];

    // Apply filters
    if (specialty) {
      filteredDoctors = filteredDoctors.filter(doc => 
        doc.specialty.toLowerCase().includes(specialty.toLowerCase())
      );
    }

    if (search) {
      filteredDoctors = filteredDoctors.filter(doc => 
        `${doc.firstName} ${doc.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedDoctors = filteredDoctors.slice(startIndex, endIndex);

    res.json({
      doctors: paginatedDoctors.map(doc => ({
        id: doc.id,
        name: `${doc.firstName} ${doc.lastName}`,
        specialty: doc.specialty,
        licenseNumber: doc.licenseNumber,
        experienceYears: doc.experienceYears,
        bio: doc.bio,
      })),
      page: parseInt(page),
      limit: parseInt(limit),
      total: filteredDoctors.length,
    });
  } catch (err) {
    logger.error('Get doctors error', { err });
    res.status(500).json({ error: 'Failed to retrieve doctors' });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = mockDoctors.find(doc => doc.id === id);

    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.json({
      id: doctor.id,
      name: `${doctor.firstName} ${doctor.lastName}`,
      email: doctor.email,
      specialty: doctor.specialty,
      licenseNumber: doctor.licenseNumber,
      experienceYears: doctor.experienceYears,
      bio: doctor.bio,
    });
  } catch (err) {
    logger.error('Get doctor by ID error', { err });
    res.status(500).json({ error: 'Failed to retrieve doctor' });
  }
};

const getDoctorAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { date } = req.query;

    // Check if doctor exists
    const doctor = mockDoctors.find(doc => doc.id === id);
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    // Filter availability
    let availability = mockAvailability.filter(slot => slot.doctorId === id);
    
    if (date) {
      availability = availability.filter(slot => slot.date === date);
    }

    res.json({
      availability: availability.map(slot => ({
        date: slot.date,
        slot: slot.slot,
      })),
    });
  } catch (err) {
    logger.error('Get doctor availability error', { err });
    res.status(500).json({ error: 'Failed to retrieve availability' });
  }
};

const updateDoctorAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { slots } = req.body; // Array of { date, time }
    const userId = req.user.userId;

    // Authorization check
    if (id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    // In a real app, we would update the database here
    logger.info('Doctor availability updated', { doctorId: id, slotsCount: slots.length });

    res.json({ message: 'Availability updated successfully', slotsAdded: slots.length });
  } catch (err) {
    logger.error('Update availability error', { err });
    res.status(500).json({ error: 'Failed to update availability' });
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  getDoctorAvailability,
  updateDoctorAvailability,
};