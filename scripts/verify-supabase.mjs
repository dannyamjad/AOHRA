import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DIRECT_URL or DATABASE_URL is required.");
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const requiredTables = ["users", "wallets", "transactions", "contacts", "notifications", "devices"];

try {
  const tableRows = await prisma.$queryRaw`
    select table_name
    from information_schema.tables
    where table_schema = 'public'
      and table_name in ('users', 'wallets', 'transactions', 'contacts', 'notifications', 'devices')
    order by table_name;
  `;

  const tables = tableRows.map((row) => row.table_name);
  const missingTables = requiredTables.filter((table) => !tables.includes(table));

  const daniel = await prisma.user.findUnique({
    where: { phone: "+92 300 1234567" },
    include: { wallet: true, transactions: true, notifications: true }
  });
  const family = await prisma.user.findUnique({
    where: { phone: "+92 300 2222222" },
    include: { wallet: true, transactions: true, notifications: true }
  });

  const result = {
    tables,
    missingTables,
    users: {
      daniel: daniel ? { name: daniel.name, phone: daniel.phone } : null,
      family: family ? { name: family.name, phone: family.phone } : null
    },
    wallets: {
      daniel: daniel?.wallet ? { balance: daniel.wallet.balance, locked: daniel.wallet.locked, qrId: daniel.wallet.qrId } : null,
      family: family?.wallet ? { balance: family.wallet.balance, locked: family.wallet.locked, qrId: family.wallet.qrId } : null
    },
    counts: {
      transactions: await prisma.transaction.count(),
      notifications: await prisma.notification.count(),
      contacts: await prisma.contact.count(),
      devices: await prisma.device.count()
    }
  };

  console.log(JSON.stringify(result, null, 2));

  if (missingTables.length || !daniel || !family || !daniel.wallet || !family.wallet || result.counts.transactions < 1 || result.counts.notifications < 1) {
    process.exit(1);
  }
} finally {
  await prisma.$disconnect();
}
