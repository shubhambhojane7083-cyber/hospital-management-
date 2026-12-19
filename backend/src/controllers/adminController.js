// src/controllers/adminController.js
const { query } = require('../utils/db');
const logger = require('../utils/logger');

const getAnalytics = async (req, res) => {
  try {
    // Total users by role
    const usersResult = await query(
      `SELECT role, COUNT(*) as count FROM users WHERE status = 'active' GROUP BY role`
    );

    // Total appointments by status
    const appointmentsResult = await query(
      `SELECT status, COUNT(*) as count FROM appointments GROUP BY status`
    );

    // Appointments this month
    const thisMonthResult = await query(
      `SELECT COUNT(*) as count FROM appointments WHERE DATE_TRUNC('month', appointment_date) = DATE_TRUNC('month', NOW())`
    );

    // Most booked doctors
    const doctorsResult = await query(
      `SELECT u.id, u.first_name, u.last_name, COUNT(a.id) as appointment_count
       FROM users u
       LEFT JOIN appointments a ON u.id = a.doctor_id
       WHERE u.role = 'doctor'
       GROUP BY u.id
       ORDER BY appointment_count DESC
       LIMIT 10`
    );

    res.json({
      usersByRole: Object.fromEntries(usersResult.rows.map(r => [r.role, r.count])),
      appointmentsByStatus: Object.fromEntries(appointmentsResult.rows.map(r => [r.status, r.count])),
      appointmentsThisMonth: parseInt(thisMonthResult.rows[0].count),
      topDoctors: doctorsResult.rows.map(r => ({
        id: r.id,
        name: `${r.first_name} ${r.last_name}`,
        appointmentCount: parseInt(r.appointment_count),
      })),
    });
  } catch (err) {
    logger.error('Get analytics error', { err });
    res.status(500).json({ error: 'Failed to retrieve analytics' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const { role, status = 'active', page = 1, limit = 10 } = req.query;

    let whereClause = 'WHERE status = $1';
    let params = [status];

    if (role) {
      params.push(role);
      whereClause += ` AND role = $${params.length}`;
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    params.push(limit);
    params.push(offset);

    const result = await query(
      `SELECT id, email, first_name, last_name, role, status, created_at
       FROM users ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    const countResult = await query(`SELECT COUNT(*) as count FROM users ${whereClause}`, params.slice(0, -2));

    res.json({
      users: result.rows.map(r => ({
        id: r.id,
        email: r.email,
        name: `${r.first_name} ${r.last_name}`,
        role: r.role,
        status: r.status,
        createdAt: r.created_at,
      })),
      page: parseInt(page),
      limit: parseInt(limit),
      total: parseInt(countResult.rows[0].count),
    });
  } catch (err) {
    logger.error('Get all users error', { err });
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
};

const getAllAppointments = async (req, res) => {
  try {
    const { status, startDate, endDate, page = 1, limit = 10 } = req.query;

    let whereClause = '';
    let params = [];

    if (status) {
      params.push(status);
      whereClause = `WHERE status = $${params.length}`;
    }

    if (startDate && endDate) {
      const operator = whereClause ? 'AND' : 'WHERE';
      params.push(startDate);
      params.push(endDate);
      whereClause += ` ${operator} appointment_date BETWEEN $${params.length - 1} AND $${params.length}`;
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    params.push(limit);
    params.push(offset);

    const result = await query(
      `SELECT a.id, a.appointment_date, a.appointment_time, a.status, 
              p.first_name as patient_name, d.first_name as doctor_name
       FROM appointments a
       JOIN users p ON a.patient_id = p.id
       JOIN users d ON a.doctor_id = d.id
       ${whereClause}
       ORDER BY a.appointment_date DESC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    res.json({
      appointments: result.rows,
      page: parseInt(page),
      limit: parseInt(limit),
    });
  } catch (err) {
    logger.error('Get all appointments error', { err });
    res.status(500).json({ error: 'Failed to retrieve appointments' });
  }
};

module.exports = {
  getAnalytics,
  getAllUsers,
  getAllAppointments,
};
