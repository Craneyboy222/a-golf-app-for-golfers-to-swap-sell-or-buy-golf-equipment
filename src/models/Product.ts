import prisma from '../lib/database';

export const getListingById = async (id: number) => {
  return prisma.listing.findUnique({
    where: { id }
  });
};

export const createListing = async (data: { userId: number; title: string; description: string; price: number; category: string; condition: string; images: string[] }) => {
  return prisma.listing.create({
    data
  });
};