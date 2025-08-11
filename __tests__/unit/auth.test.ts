import { authenticateUser, registerUser } from '../services/auth';
import { mockRequest, mockResponse } from '../test-utils/mocks';
describe('Authentication Service', () => {
  it('should register a new user successfully', async () => {
    const req = mockRequest({ body: { username: 'testuser', password: 'password', email: 'test@example.com' } });
    const res = mockResponse();
    await registerUser(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('should authenticate a user successfully', async () => {
    const req = mockRequest({ body: { username: 'testuser', password: 'password' } });
    const res = mockResponse();
    await authenticateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});