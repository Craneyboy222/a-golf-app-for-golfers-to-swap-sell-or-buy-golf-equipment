import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/listings retrieves all listings', async () => {
    const response = await request(app).get('/api/listings');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/users/register creates a new user', async () => {
    const response = await request(app).post('/api/users/register').send({ username: 'newuser', password: 'password', email: 'newuser@example.com' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('token');
  });

  test('POST /api/messages sends a message', async () => {
    const response = await request(app).post('/api/messages').send({ senderId: 1, receiverId: 2, content: 'Hi there!' });
    expect(response.status).toBe(201);
  });

  test('GET /api/reviews/:userId retrieves reviews for a user', async () => {
    const response = await request(app).get('/api/reviews/1');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/wishlist adds a listing to the wishlist', async () => {
    const response = await request(app).post('/api/wishlist').send({ userId: 1, listingId: 1 });
    expect(response.status).toBe(201);
  });
});