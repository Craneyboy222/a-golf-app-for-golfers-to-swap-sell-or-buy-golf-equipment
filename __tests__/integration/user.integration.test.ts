import request from 'supertest';
import app from '../app';
describe('User Integration', () => {
  it('should get user profile', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('username');
  });
});