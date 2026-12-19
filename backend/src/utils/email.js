// src/utils/email.js
const nodemailer = require('nodemailer');
const logger = require('./logger');

let transporter;

const initEmailTransport = () => {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
};

const sendEmail = async (to, subject, html) => {
  try {
    if (!transporter) {
      initEmailTransport();
    }

    const result = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    });

    logger.info('Email sent successfully', { to, subject, messageId: result.messageId });
    return result;
  } catch (err) {
    logger.error('Email sending failed', { to, subject, err: err.message });
    throw err;
  }
};

const sendAppointmentConfirmation = async (email, appointment, doctorName, patientName) => {
  const html = `
    <h2>Appointment Confirmation</h2>
    <p>Dear ${patientName},</p>
    <p>Your appointment has been successfully booked.</p>
    <p><strong>Appointment Details:</strong></p>
    <ul>
      <li>Doctor: ${doctorName}</li>
      <li>Date: ${new Date(appointment.appointment_date).toLocaleDateString()}</li>
      <li>Time: ${appointment.appointment_time}</li>
      <li>Appointment ID: ${appointment.id}</li>
    </ul>
    <p>Please arrive 10 minutes early.</p>
    <p>Best regards,<br/>Hospital Booking System</p>
  `;

  return sendEmail(email, 'Appointment Confirmation', html);
};

const sendAppointmentReminder = async (email, appointment, doctorName, patientName) => {
  const html = `
    <h2>Appointment Reminder</h2>
    <p>Dear ${patientName},</p>
    <p>This is a reminder about your upcoming appointment.</p>
    <p><strong>Appointment Details:</strong></p>
    <ul>
      <li>Doctor: ${doctorName}</li>
      <li>Date: ${new Date(appointment.appointment_date).toLocaleDateString()}</li>
      <li>Time: ${appointment.appointment_time}</li>
      <li>Location: Main Hospital Building</li>
    </ul>
    <p>If you need to cancel or reschedule, please do so at least 24 hours in advance.</p>
    <p>Best regards,<br/>Hospital Booking System</p>
  `;

  return sendEmail(email, 'Appointment Reminder', html);
};

const sendPasswordReset = async (email, resetToken, userName) => {
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
  const html = `
    <h2>Password Reset Request</h2>
    <p>Dear ${userName},</p>
    <p>You requested to reset your password. Click the link below to proceed:</p>
    <p><a href="${resetLink}">Reset Password</a></p>
    <p>This link will expire in 1 hour.</p>
    <p>If you didn't request this, please ignore this email.</p>
    <p>Best regards,<br/>Hospital Booking System</p>
  `;

  return sendEmail(email, 'Password Reset Request', html);
};

module.exports = {
  initEmailTransport,
  sendEmail,
  sendAppointmentConfirmation,
  sendAppointmentReminder,
  sendPasswordReset,
};
