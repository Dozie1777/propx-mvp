const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.property.createMany({
    data: [
      { title: "Manchester Buy-to-Let Apartment", location: "Manchester, UK", price: 185000, yieldRate: 6.8, strategy: "Buy-to-let" },
      { title: "Birmingham Refurb Opportunity", location: "Birmingham, UK", price: 142000, yieldRate: 8.1, strategy: "Refurbish & rent" },
      { title: "Liverpool Student Rental", location: "Liverpool, UK", price: 160000, yieldRate: 7.4, strategy: "Student let" }
    ]
  });

  await prisma.contractor.createMany({
    data: [
      { name: "NorthBuild Renovations", trade: "Refurbishment", location: "Manchester", rating: 4.8 },
      { name: "Midlands Property Works", trade: "Electrical & Fit-out", location: "Birmingham", rating: 4.7 },
      { name: "UrbanLet Maintenance", trade: "Maintenance", location: "Liverpool", rating: 4.6 }
    ]
  });

  console.log("PropX seed complete.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
