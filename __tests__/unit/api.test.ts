import request from 'supertest';
import app from '../app';
describe('API Endpoints', () => {
  it('GET /api/listings should return all listings', async () => {
    const res = await request(app).get('/api/listings');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});