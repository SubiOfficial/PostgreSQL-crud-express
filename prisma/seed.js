const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  const email = 'admin@test.com';

  const exists = await prisma.user.findUnique({ where: { email }});

  if (!exists) {
    const hashed = await bcrypt.hash('admin123', 10);

    await prisma.user.create({
      data: {
        email,
        password: hashed,
        name: 'Admin'
      }
    });
    console.log("Admin user created!");
  } else {
    console.log("Admin user already exists.");
  }
}

main().finally(() => prisma.$disconnect());
