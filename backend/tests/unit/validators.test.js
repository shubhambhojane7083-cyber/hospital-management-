// backend/tests/unit/validators.test.js
const {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  sanitizeString,
  validateAppointmentDate,
} = require('../../src/utils/validators');

describe('Validators', () => {
  describe('validateEmail', () => {
    it('should validate correct emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('should reject invalid emails', () => {
      expect(validateEmail('invalid.email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate strong passwords', () => {
      expect(validatePassword('StrongPass123')).toBe(true);
      expect(validatePassword('MyPassword@456')).toBe(true);
    });

    it('should reject weak passwords', () => {
      expect(validatePassword('weak')).toBe(false);
      expect(validatePassword('nouppercase123')).toBe(false);
      expect(validatePassword('NOLOWERCASE123')).toBe(false);
      expect(validatePassword('NoNumbers')).toBe(false);
    });
  });

  describe('sanitizeString', () => {
    it('should escape HTML characters', () => {
      expect(sanitizeString('<script>alert("xss")</script>')).toContain('&lt;script&gt;');
    });

    it('should trim whitespace', () => {
      expect(sanitizeString('  hello  ')).toBe('hello');
    });
  });

  describe('validateAppointmentDate', () => {
    it('should accept future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 5);
      expect(validateAppointmentDate(futureDate.toISOString())).toBe(true);
    });

    it('should reject past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 5);
      expect(validateAppointmentDate(pastDate.toISOString())).toBe(false);
    });

    it('should reject dates beyond 90 days', () => {
      const farDate = new Date();
      farDate.setDate(farDate.getDate() + 100);
      expect(validateAppointmentDate(farDate.toISOString())).toBe(false);
    });
  });
});
