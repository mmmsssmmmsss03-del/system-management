import prisma from "@/utilis/db";

async function main() {
  const demoClerkId = "user_3GxyT8h0xPD2giBNexmFxAc5GNc";

  const result = await prisma.product.createMany({
    data: Array.from({ length: 25 }).map((_, index) => ({
      name: `Product ${index + 1}`,
      ClerkId: demoClerkId,
      quantity: Math.floor(Math.random() * 100) + 1,
      price: Math.floor(Math.random() * 100) + 1,
      lowStockAt: 5,
      createdAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24),
      updatedAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24),
    })),
  });

  console.log(`Inserted ${result.count} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
 