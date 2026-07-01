import type { DemoState } from "@/components/app/appState";
import { prisma } from "./prisma";

const chartLabels = ["1 Jul", "5 Jul", "9 Jul", "13 Jul", "17 Jul", "21 Jul", "25 Jul", "29 Jul", "31 Jul"];

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function startOfYesterday() {
  const today = startOfToday();
  return new Date(today.getTime() - 24 * 60 * 60 * 1000);
}

function transactionGroup(date: Date) {
  const today = startOfToday();
  const yesterday = startOfYesterday();
  if (date >= today) return "Today";
  if (date >= yesterday) return "Yesterday";
  return new Intl.DateTimeFormat("en-PK", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Karachi" }).format(date);
}

function transactionTime(date: Date) {
  return new Intl.DateTimeFormat("en-PK", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Karachi"
  }).format(date);
}

function buildChart(transactions: Array<{ type: "IN" | "OUT"; amount: number }>) {
  const moneyIn = transactions.filter((transaction) => transaction.type === "IN").reduce((total, transaction) => total + transaction.amount, 0);
  const moneyOut = transactions.filter((transaction) => transaction.type === "OUT").reduce((total, transaction) => total + transaction.amount, 0);
  const inBase = Math.max(moneyIn / 1600, 18);
  const outBase = Math.max(moneyOut / 1400, 12);

  return chartLabels.map((label, index) => ({
    label,
    in: Math.min(Math.round(inBase + index * 4 + (index % 3) * 7), 92),
    out: Math.min(Math.round(outBase + index * 3 + (index % 2) * 6), 76)
  }));
}

export async function getAppData(userId: string): Promise<DemoState> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      wallet: true,
      contacts: { orderBy: { createdAt: "asc" } },
      notifications: { orderBy: { createdAt: "desc" }, take: 8 },
      transactions: { orderBy: { createdAt: "desc" }, take: 40 }
    }
  });

  if (!user || !user.wallet) {
    throw new Error("USER_DATA_NOT_FOUND");
  }

  const allCompletedTransactions = await prisma.transaction.findMany({
    where: { userId: user.id, status: "COMPLETED" },
    select: { type: true, amount: true, category: true, createdAt: true }
  });

  const today = startOfToday();
  const moneyIn = allCompletedTransactions.filter((transaction) => transaction.type === "IN").reduce((total, transaction) => total + transaction.amount, 0);
  const moneyOut = allCompletedTransactions.filter((transaction) => transaction.type === "OUT").reduce((total, transaction) => total + transaction.amount, 0);
  const todayIn = allCompletedTransactions
    .filter((transaction) => transaction.type === "IN" && transaction.createdAt >= today)
    .reduce((total, transaction) => total + transaction.amount, 0);
  const todayOut = allCompletedTransactions
    .filter((transaction) => transaction.type === "OUT" && transaction.createdAt >= today)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const categoryTotals = new Map<string, number>();
  for (const transaction of allCompletedTransactions.filter((item) => item.type === "OUT")) {
    categoryTotals.set(transaction.category, (categoryTotals.get(transaction.category) ?? 0) + transaction.amount);
  }
  const totalCategorySpend = Array.from(categoryTotals.values()).reduce((total, amount) => total + amount, 0);

  const categories = Array.from(categoryTotals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, amount]) => ({
      name,
      amount,
      percent: totalCategorySpend ? Math.max(1, Math.round((amount / totalCategorySpend) * 100)) : 0
    }));

  return {
    user: {
      id: user.id,
      name: user.name,
      business: user.businessName,
      city: user.city,
      tier: user.tier,
      phone: user.phone
    },
    wallet: {
      id: user.wallet.id,
      qrId: user.wallet.qrId
    },
    balances: {
      total: user.wallet.balance + user.wallet.locked,
      available: user.wallet.balance,
      locked: user.wallet.locked,
      currency: user.wallet.currency
    },
    summary: {
      moneyIn,
      moneyOut,
      todayIn,
      todayOut
    },
    paymentLink: `https://pay.aohra.test/${user.wallet.qrId}`,
    transactions: user.transactions.map((transaction) => ({
      id: transaction.id,
      title: transaction.title,
      time: transactionTime(transaction.createdAt),
      type: transaction.type === "IN" ? "in" : "out",
      amount: transaction.amount,
      group: transactionGroup(transaction.createdAt)
    })),
    categories,
    pendingPayments: user.contacts
      .filter((contact) => contact.pendingAmount > 0)
      .map((contact) => ({
        name: contact.name,
        amount: contact.pendingAmount,
        due: contact.dueLabel ?? "Pending in test mode"
      })),
    contacts: user.contacts.map((contact) => ({
      id: contact.id,
      name: contact.name,
      phone: contact.phone,
      label: contact.label,
      userId: contact.contactUserId
    })),
    notifications: user.notifications.map((notification) => ({
      id: notification.id,
      title: notification.title,
      body: notification.body,
      read: notification.read,
      createdAt: notification.createdAt.toISOString()
    })),
    chart: buildChart(allCompletedTransactions),
    paymentReceived: user.transactions.some((transaction) => transaction.referenceId.startsWith("qr-")),
    testMode: true
  };
}
