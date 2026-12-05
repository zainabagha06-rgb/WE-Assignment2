
const request = require('supertest');
const app = require('./app');
const pool = require('./db');

const testEmail = 'testuser_integration@example.com';

beforeAll(async () => {
  await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
});

afterAll(async () => {
  await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
  await pool.end();
});

test('POST /users creates a user and stores it in the database', async () => {
  const response = await request(app)
    .post('/users')
    .send({ name: 'Test User', email: testEmail });

  expect(response.statusCode).toBe(201);
  expect(response.body.email).toBe(testEmail);

  const result = await pool.query('SELECT * FROM users WHERE email = $1', [
    testEmail,
  ]);
  expect(result.rows.length).toBe(1);
  expect(result.rows[0].name).toBe('Test User');
});