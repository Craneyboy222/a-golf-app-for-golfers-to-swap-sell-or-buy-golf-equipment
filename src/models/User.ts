import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id }
  });
};

export const createUser = async (data: { username: string; passwordHash: string; email: string; profilePicture?: string }) => {
  return prisma.user.create({
    data
  });
};