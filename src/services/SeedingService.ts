import DatabaseService from './DatabaseService';

class SeedingService {
  async seedDatabase() {
    try {
      await DatabaseService.query('INSERT INTO users (username, password_hash, email) VALUES ($1, $2, $3)', ['admin', 'hashed_password', 'admin@example.com']);
      // Add more seeding logic...
    } catch (err) {
      console.error('Seeding error: ', err);
      throw new Error('Failed to seed database');
    }
  }
}

export default new SeedingService();