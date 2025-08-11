import { PrismaClient } from '@prisma/client';
import userSeed from './seed/users';
import productSeed from './seed/products';
import orderSeed from './seed/orders';

const prisma = new PrismaClient();

async function main() {
  await userSeed(prisma);
  await productSeed(prisma);
  await orderSeed(prisma);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });