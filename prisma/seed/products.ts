import { PrismaClient } from '@prisma/client';

const productSeed = async (prisma: PrismaClient) => {
  await prisma.listings.createMany({
    data: [
      { user_id: 1, title: 'Golf Club Set', description: 'A complete set of golf clubs.', price: 299.99, category: 'Clubs', condition: 'New', images: ['https://example.com/images/clubset.jpg'] },
      { user_id: 2, title: 'Golf Balls', description: 'A pack of 12 golf balls.', price: 19.99, category: 'Balls', condition: 'New', images: ['https://example.com/images/golfballs.jpg'] }
    ]
  });
};

export default productSeed;