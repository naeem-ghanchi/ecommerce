import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      { title: 'Phone A', description: 'Budget phone', priceCents: 19999, imageUrl: 'https://picsum.photos/200' },
      { title: 'Phone B', description: 'Premium phone', priceCents: 49999, imageUrl: 'https://picsum.photos/201' }
    ]
  });
  console.log('Database seeded');
}

main().catch(console.error).finally(() => prisma.$disconnect());
