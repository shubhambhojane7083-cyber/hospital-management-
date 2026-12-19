-- database/seeds.sql
-- Seed data for Hospital Appointment Booking System

-- Admin user (password: Admin@123)
INSERT INTO users (email, password, first_name, last_name, role, status) VALUES 
('admin@hospital.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Admin', 'User', 'admin', 'active')
ON CONFLICT DO NOTHING;

-- Sample patients (password: Patient@123)
INSERT INTO users (email, password, first_name, last_name, role, status) VALUES 
('john.doe@email.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'John', 'Doe', 'patient', 'active'),
('jane.smith@email.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Jane', 'Smith', 'patient', 'active'),
('robert.wilson@email.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Robert', 'Wilson', 'patient', 'active')
ON CONFLICT DO NOTHING;

-- Sample doctors (password: Doctor@123)
INSERT INTO users (email, password, first_name, last_name, role, status) VALUES 
('dr.sarah.johnson@hospital.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Sarah', 'Johnson', 'doctor', 'active'),
('dr.michael.brown@hospital.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Michael', 'Brown', 'doctor', 'active'),
('dr.emily.davis@hospital.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'Emily', 'Davis', 'doctor', 'active'),
('dr.james.miller@hospital.com', '$2a$12$2Y3r.5L7z8r7K8y.0L1N9.zN5M2z1a0b3c4d5e6f7g8h9i0j1k2l3m4n', 'James', 'Miller', 'doctor', 'active')
ON CONFLICT DO NOTHING;

-- Patient details
INSERT INTO patients (user_id, phone_number, date_of_birth, gender, address, city, state, postal_code) 
SELECT id, '+1-555-0101', '1990-05-15', 'M', '123 Main St', 'New York', 'NY', '10001' FROM users WHERE email = 'john.doe@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO patients (user_id, phone_number, date_of_birth, gender, address, city, state, postal_code) 
SELECT id, '+1-555-0102', '1992-08-22', 'F', '456 Oak Ave', 'New York', 'NY', '10002' FROM users WHERE email = 'jane.smith@email.com'
ON CONFLICT DO NOTHING;

INSERT INTO patients (user_id, phone_number, date_of_birth, gender, address, city, state, postal_code) 
SELECT id, '+1-555-0103', '1988-03-10', 'M', '789 Pine St', 'New York', 'NY', '10003' FROM users WHERE email = 'robert.wilson@email.com'
ON CONFLICT DO NOTHING;

-- Doctor details
INSERT INTO doctors (user_id, license_number, specialty, experience_years, bio)
SELECT id, 'LIC-001-CA', 'General Practice', 12, 'Experienced general practitioner with focus on preventive care' FROM users WHERE email = 'dr.sarah.johnson@hospital.com'
ON CONFLICT DO NOTHING;

INSERT INTO doctors (user_id, license_number, specialty, experience_years, bio)
SELECT id, 'LIC-002-CA', 'Cardiology', 15, 'Specialist in heart and cardiovascular diseases' FROM users WHERE email = 'dr.michael.brown@hospital.com'
ON CONFLICT DO NOTHING;

INSERT INTO doctors (user_id, license_number, specialty, experience_years, bio)
SELECT id, 'LIC-003-CA', 'Pediatrics', 10, 'Child specialist with expertise in pediatric care' FROM users WHERE email = 'dr.emily.davis@hospital.com'
ON CONFLICT DO NOTHING;

INSERT INTO doctors (user_id, license_number, specialty, experience_years, bio)
SELECT id, 'LIC-004-CA', 'Orthopedics', 18, 'Orthopedic surgeon specializing in joint and bone health' FROM users WHERE email = 'dr.james.miller@hospital.com'
ON CONFLICT DO NOTHING;

-- Sample availability for doctors (next 30 days, 9 AM to 5 PM)
-- Dr. Sarah Johnson
INSERT INTO doctor_availability (doctor_id, availability_date, available_slot, is_booked)
WITH RECURSIVE dates AS (
  SELECT CURRENT_DATE + INTERVAL '1 day' as availability_date
  UNION ALL
  SELECT availability_date + INTERVAL '1 day' FROM dates WHERE availability_date < CURRENT_DATE + INTERVAL '30 days'
),
times AS (
  SELECT CAST('09:00' AS TIME) as available_slot UNION ALL
  SELECT CAST('10:00' AS TIME) UNION ALL
  SELECT CAST('11:00' AS TIME) UNION ALL
  SELECT CAST('14:00' AS TIME) UNION ALL
  SELECT CAST('15:00' AS TIME)
),
dr_sarah AS (
  SELECT id FROM users WHERE email = 'dr.sarah.johnson@hospital.com'
)
SELECT (SELECT id FROM dr_sarah), d.availability_date, t.available_slot, FALSE
FROM dates d, times t
WHERE EXTRACT(DOW FROM d.availability_date) NOT IN (0, 6)
ON CONFLICT DO NOTHING;

-- Dr. Michael Brown
INSERT INTO doctor_availability (doctor_id, availability_date, available_slot, is_booked)
WITH RECURSIVE dates AS (
  SELECT CURRENT_DATE + INTERVAL '1 day' as availability_date
  UNION ALL
  SELECT availability_date + INTERVAL '1 day' FROM dates WHERE availability_date < CURRENT_DATE + INTERVAL '30 days'
),
times AS (
  SELECT CAST('10:00' AS TIME) as available_slot UNION ALL
  SELECT CAST('11:00' AS TIME) UNION ALL
  SELECT CAST('13:00' AS TIME) UNION ALL
  SELECT CAST('14:00' AS TIME) UNION ALL
  SELECT CAST('16:00' AS TIME)
),
dr_michael AS (
  SELECT id FROM users WHERE email = 'dr.michael.brown@hospital.com'
)
SELECT (SELECT id FROM dr_michael), d.availability_date, t.available_slot, FALSE
FROM dates d, times t
WHERE EXTRACT(DOW FROM d.availability_date) NOT IN (0, 6)
ON CONFLICT DO NOTHING;

-- Dr. Emily Davis
INSERT INTO doctor_availability (doctor_id, availability_date, available_slot, is_booked)
WITH RECURSIVE dates AS (
  SELECT CURRENT_DATE + INTERVAL '1 day' as availability_date
  UNION ALL
  SELECT availability_date + INTERVAL '1 day' FROM dates WHERE availability_date < CURRENT_DATE + INTERVAL '30 days'
),
times AS (
  SELECT CAST('09:00' AS TIME) as available_slot UNION ALL
  SELECT CAST('11:00' AS TIME) UNION ALL
  SELECT CAST('13:00' AS TIME) UNION ALL
  SELECT CAST('15:00' AS TIME) UNION ALL
  SELECT CAST('16:00' AS TIME)
),
dr_emily AS (
  SELECT id FROM users WHERE email = 'dr.emily.davis@hospital.com'
)
SELECT (SELECT id FROM dr_emily), d.availability_date, t.available_slot, FALSE
FROM dates d, times t
WHERE EXTRACT(DOW FROM d.availability_date) NOT IN (0, 6)
ON CONFLICT DO NOTHING;

-- Dr. James Miller
INSERT INTO doctor_availability (doctor_id, availability_date, available_slot, is_booked)
WITH RECURSIVE dates AS (
  SELECT CURRENT_DATE + INTERVAL '1 day' as availability_date
  UNION ALL
  SELECT availability_date + INTERVAL '1 day' FROM dates WHERE availability_date < CURRENT_DATE + INTERVAL '30 days'
),
times AS (
  SELECT CAST('09:00' AS TIME) as available_slot UNION ALL
  SELECT CAST('10:00' AS TIME) UNION ALL
  SELECT CAST('14:00' AS TIME) UNION ALL
  SELECT CAST('15:00' AS TIME) UNION ALL
  SELECT CAST('16:00' AS TIME)
),
dr_james AS (
  SELECT id FROM users WHERE email = 'dr.james.miller@hospital.com'
)
SELECT (SELECT id FROM dr_james), d.availability_date, t.available_slot, FALSE
FROM dates d, times t
WHERE EXTRACT(DOW FROM d.availability_date) NOT IN (0, 6)
ON CONFLICT DO NOTHING;
