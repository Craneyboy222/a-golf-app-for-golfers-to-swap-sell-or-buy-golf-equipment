export async function loginUser(app, username, password) {
  const response = await app.post('/api/users/login').send({ username, password });
  return response.body.token;
}

export async function createTestUser(app, userData) {
  const response = await app.post('/api/users/register').send(userData);
  return response.body;
}