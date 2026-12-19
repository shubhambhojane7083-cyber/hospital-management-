// backend/tests/integration/auth.integration.test.js
const request = require('supertest');
const app = require('../../src/app');

describe('Authentication Integration Tests', () => {
  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: `test-${Date.now()}@example.com`,
          password: 'TestPass123',
          confirmPassword: 'TestPass123',
          firstName: 'Test',
          lastName: 'User',
          role: 'patient',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('accessToken');
      expect(res.body.user).toHaveProperty('email');
    });

    it('should reject duplicate email', async () => {
      const email = `test-${Date.now()}@example.com`;

      // First registration
      await request(app)
        .post('/api/auth/register')
        .send({
          email,
          password: 'TestPass123',
          confirmPassword: 'TestPass123',
          firstName: 'Test',
          lastName: 'User',
        });

      // Second registration with same email
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email,
          password: 'TestPass123',
          confirmPassword: 'TestPass123',
          firstName: 'Test',
          lastName: 'User',
        });

      expect(res.statusCode).toBe(409);
    });

    it('should reject weak password', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: `test-${Date.now()}@example.com`,
          password: 'weak',
          confirmPassword: 'weak',
          firstName: 'Test',
          lastName: 'User',
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    let testUser = {
      email: `test-${Date.now()}@example.com`,
      password: 'TestPass123',
    };

    beforeAll(async () => {
      await request(app)
        .post('/api/auth/register')
        .send({
          ...testUser,
          confirmPassword: testUser.password,
          firstName: 'Test',
          lastName: 'User',
        });
    });

    it('should login with valid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send(testUser);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('accessToken');
    });

    it('should reject invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: testUser.email,
          password: 'WrongPassword123',
        });

      expect(res.statusCode).toBe(401);
    });
  });
});
