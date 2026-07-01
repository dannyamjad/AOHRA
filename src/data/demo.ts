export type TransactionType = "in" | "out";

export type Transaction = {
  id: number | string;
  title: string;
  time: string;
  type: TransactionType;
  amount: number;
  group: string;
};

export const demoData = {
  user: {
    name: "Ali Raza",
    business: "Ali's Store",
    city: "Lahore, Pakistan",
    tier: "Pro Merchant"
  },
  balances: {
    total: 48750,
    available: 38250,
    locked: 10500,
    currency: "PKR"
  },
  summary: {
    moneyIn: 85400,
    moneyOut: 42250,
    todayIn: 12500,
    todayOut: 4200
  },
  paymentLink: "https://pay.pk/ali.raza",
  transactions: [
    { id: 1, title: "Received from Hassan", time: "10:45 AM", type: "in", amount: 12500, group: "Today" },
    { id: 2, title: "Paid to Electricity Bill", time: "09:30 AM", type: "out", amount: 2850, group: "Today" },
    { id: 3, title: "Paid to Zara Store", time: "08:15 AM", type: "out", amount: 4200, group: "Today" },
    { id: 4, title: "Received from Sara", time: "06:20 PM", type: "in", amount: 5000, group: "Yesterday" },
    { id: 5, title: "Mobile Top-up", time: "04:10 PM", type: "out", amount: 300, group: "Yesterday" },
    { id: 6, title: "Paid to Internet Bill", time: "01:05 PM", type: "out", amount: 1200, group: "Yesterday" },
    { id: 7, title: "Received from Bilal", time: "05:42 PM", type: "in", amount: 8750, group: "May 10, 2025" },
    { id: 8, title: "Paid to Supplier", time: "02:28 PM", type: "out", amount: 6400, group: "May 10, 2025" }
  ] satisfies Transaction[],
  categories: [
    { name: "Shopping", amount: 18750, percent: 44 },
    { name: "Transport", amount: 8450, percent: 20 },
    { name: "Bills & Utilities", amount: 6200, percent: 15 },
    { name: "Food & Drinks", amount: 4850, percent: 11 },
    { name: "Others", amount: 3350, percent: 10 }
  ],
  pendingPayments: [
    { name: "Ahmed", amount: 3750, due: "Due since May 11, 2025" },
    { name: "Usman Auto Parts", amount: 4250, due: "Due since 2 days" }
  ],
  chart: [
    { label: "1 May", in: 38, out: 18 },
    { label: "4 May", in: 54, out: 24 },
    { label: "8 May", in: 76, out: 42 },
    { label: "12 May", in: 46, out: 28 },
    { label: "16 May", in: 69, out: 36 },
    { label: "20 May", in: 41, out: 22 },
    { label: "24 May", in: 78, out: 43 },
    { label: "28 May", in: 52, out: 31 },
    { label: "31 May", in: 64, out: 34 }
  ]
};
