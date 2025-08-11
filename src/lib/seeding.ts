import { seedDatabase } from '../utils/seeding';

export const runSeeding = async () => {
  try {
    await seedDatabase();
    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Seeding failed', error);
  }
};