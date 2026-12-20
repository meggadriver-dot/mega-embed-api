import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Intentionally does not create demo media or fake playback URLs.
  // Add only catalog records and sources for which you have distribution rights.
  console.info("MegaEmbed database seed: no demo records inserted.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
