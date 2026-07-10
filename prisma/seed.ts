import { PrismaClient, RoleName } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const shop = await prisma.shop.upsert({
    where: { slug: "barber-kozim" },
    update: {},
    create: {
      name: "BARBER KOZIM",
      slug: "barber-kozim",
      settings: {
        create: {
          shopName: "BARBER KOZIM",
          timezone: "Asia/Tashkent",
          currency: "UZS",
          defaultLanguage: "ru",
          bookingEnabled: false,
          loyaltyEnabled: true,
          telegramNotificationsEnabled: false,
        },
      },
    },
  });

  await Promise.all(
    Object.values(RoleName).map((name) =>
      prisma.role.upsert({
        where: {
          shopId_name: {
            shopId: shop.id,
            name,
          },
        },
        update: {},
        create: {
          shopId: shop.id,
          name,
          description: `${name} access role`,
        },
      }),
    ),
  );
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
