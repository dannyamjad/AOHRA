import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const seedDatabaseUrl = process.env.DIRECT_URL ?? process.env.DATABASE_URL;

if (!seedDatabaseUrl) {
  console.error("DIRECT_URL or DATABASE_URL is required before running prisma db seed.");
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString: seedDatabaseUrl });
const prisma = new PrismaClient({ adapter });

const danielPhone = "+92 300 1234567";
const familyPhone = "+92 300 2222222";

async function upsertUser({ phone, name, businessName, businessType, city, tier, balance, locked, qrId }) {
  const user = await prisma.user.upsert({
    where: { phone },
    update: { name, businessName, businessType, city, tier },
    create: { phone, name, businessName, businessType, city, tier }
  });

  await prisma.wallet.upsert({
    where: { userId: user.id },
    update: { balance, locked, qrId, currency: "PKR" },
    create: { userId: user.id, balance, locked, qrId, currency: "PKR" }
  });

  return user;
}

async function main() {
  const daniel = await upsertUser({
    phone: danielPhone,
    name: "Daniel",
    businessName: "Daniel's Studio",
    businessType: "Freelancer",
    city: "Lahore, Pakistan",
    tier: "Test Merchant",
    balance: 48750,
    locked: 10500,
    qrId: "AOHRA-DANIEL-WALLET"
  });

  const family = await upsertUser({
    phone: familyPhone,
    name: "Family Test User",
    businessName: "Family Wallet",
    businessType: "Family",
    city: "Lahore, Pakistan",
    tier: "Test Account",
    balance: 72000,
    locked: 0,
    qrId: "AOHRA-FAMILY-WALLET"
  });

  await prisma.device.deleteMany({ where: { userId: { in: [daniel.id, family.id] } } });
  await prisma.transaction.deleteMany({ where: { referenceId: { startsWith: "seed-" } } });
  await prisma.notification.deleteMany({
    where: {
      userId: { in: [daniel.id, family.id] },
      OR: [{ title: { startsWith: "Seed" } }, { title: { startsWith: "Test account" } }]
    }
  });

  await prisma.contact.upsert({
    where: { ownerUserId_phone: { ownerUserId: daniel.id, phone: familyPhone } },
    update: { contactUserId: family.id, name: "Family Test User", label: "Family", pendingAmount: 3750, dueLabel: "Due since today" },
    create: {
      ownerUserId: daniel.id,
      contactUserId: family.id,
      name: "Family Test User",
      phone: familyPhone,
      label: "Family",
      pendingAmount: 3750,
      dueLabel: "Due since today"
    }
  });

  await prisma.contact.upsert({
    where: { ownerUserId_phone: { ownerUserId: family.id, phone: danielPhone } },
    update: { contactUserId: daniel.id, name: "Daniel", label: "Family", pendingAmount: 0, dueLabel: null },
    create: {
      ownerUserId: family.id,
      contactUserId: daniel.id,
      name: "Daniel",
      phone: danielPhone,
      label: "Family",
      pendingAmount: 0
    }
  });

  await prisma.transaction.createMany({
    data: [
      {
        userId: daniel.id,
        counterpartyUserId: family.id,
        referenceId: "seed-daniel-in-1",
        type: "IN",
        title: "Received from Family Test User",
        amount: 12500,
        category: "Transfer",
        createdAt: new Date("2026-07-01T05:45:00.000Z")
      },
      {
        userId: daniel.id,
        referenceId: "seed-daniel-out-1",
        type: "OUT",
        title: "Paid to Electricity Bill",
        amount: 2850,
        category: "Bills & Utilities",
        createdAt: new Date("2026-07-01T04:30:00.000Z")
      },
      {
        userId: daniel.id,
        referenceId: "seed-daniel-out-2",
        type: "OUT",
        title: "Paid to Supplier",
        amount: 6400,
        category: "Business",
        createdAt: new Date("2026-06-30T09:28:00.000Z")
      },
      {
        userId: family.id,
        counterpartyUserId: daniel.id,
        referenceId: "seed-family-out-1",
        type: "OUT",
        title: "Sent to Daniel",
        amount: 12500,
        category: "Transfer",
        createdAt: new Date("2026-07-01T05:45:00.000Z")
      }
    ]
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: daniel.id,
        title: "Seed payment received",
        body: "Family Test User sent PKR 12,500 in test mode."
      },
      {
        userId: family.id,
        title: "Seed transfer sent",
        body: "You sent PKR 12,500 to Daniel in test mode."
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
