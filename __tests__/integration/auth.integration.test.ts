import request from 'supertest';
import app from '../app';
describe('Authentication Integration', () => {
  it('should register and login a user', async () => {
    await request(app).post('/api/users/register').send({ username: 'integrationUser', email: 'integration@example.com', password: 'password' });
    const res = await request(app).post('/api/users/login').send({ username: 'integrationUser', password: 'password' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});