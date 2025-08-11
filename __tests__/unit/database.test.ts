import { Pool } from 'pg';
import { createUser, createListing, createMessage, createReview, createWishlistItem } from '../src/database';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

describe('Database Unit Tests', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('createUser inserts a new user into the database', async () => {
    const user = await createUser(pool, 'testuser', 'hashedpassword', 'test@example.com');
    expect(user).toHaveProperty('id');
  });

  test('createListing inserts a new listing into the database', async () => {
    const listing = await createListing(pool, 1, 'Golf Club', 'Great condition', 99.99, 'Clubs', 'New', []);
    expect(listing).toHaveProperty('id');
  });

  test('createMessage inserts a new message into the database', async () => {
    const message = await createMessage(pool, 1, 2, 'Hello there!');
    expect(message).toHaveProperty('id');
  });

  test('createReview inserts a new review into the database', async () => {
    const review = await createReview(pool, 1, 2, 5, 'Great buyer!');
    expect(review).toHaveProperty('id');
  });

  test('createWishlistItem adds a new item to the wishlist', async () => {
    const wishlistItem = await createWishlistItem(pool, 1, 1);
    expect(wishlistItem).toHaveProperty('id');
  });
});