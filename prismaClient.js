const { PrismaClient } = require("@prisma/client");

// Single instance for the app
const prisma = new PrismaClient();

// Optional helper function
function getPrisma(req) {
  // Here you can customize per request if needed
  return prisma;
}

module.exports = { getPrisma };
