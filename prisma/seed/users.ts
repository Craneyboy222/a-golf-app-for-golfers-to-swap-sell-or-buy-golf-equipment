import { PrismaClient } from '@prisma/client';

const userSeed = async (prisma: PrismaClient) => {
  await prisma.users.createMany({
    data: [
      { username: 'golfer1', password_hash: 'hashed_password_1', email: 'golfer1@example.com', profile_picture: 'https://example.com/images/golfer1.jpg' },
      { username: 'golfer2', password_hash: 'hashed_password_2', email: 'golfer2@example.com', profile_picture: 'https://example.com/images/golfer2.jpg' }
    ]
  });
};

export default userSeed;