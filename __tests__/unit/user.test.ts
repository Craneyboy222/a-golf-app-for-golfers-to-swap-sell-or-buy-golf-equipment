import { getUserProfile } from '../services/user';
import { mockRequest, mockResponse } from '../test-utils/mocks';
describe('User Service', () => {
  it('should retrieve user profile successfully', async () => {
    const req = mockRequest({ params: { id: '1' } });
    const res = mockResponse();
    await getUserProfile(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});