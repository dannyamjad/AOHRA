import { demoData, type Transaction } from "@/data/demo";

export type DemoState = {
  user: {
    id: string;
    name: string;
    business: string;
    city: string;
    tier: string;
    phone: string;
  };
  wallet: {
    id: string;
    qrId: string;
  };
  balances: typeof demoData.balances;
  summary: typeof demoData.summary;
  transactions: Transaction[];
  chart: typeof demoData.chart;
  categories: typeof demoData.categories;
  pendingPayments: typeof demoData.pendingPayments;
  contacts: Array<{
    id: string;
    name: string;
    phone: string;
    label: string;
    userId: string | null;
  }>;
  notifications: Array<{
    id: string;
    title: string;
    body: string;
    read: boolean;
    createdAt: string;
  }>;
  paymentLink: string;
  paymentReceived: boolean;
  testMode: boolean;
};

export const initialDemoState: DemoState = {
  user: {
    id: "demo-user",
    name: demoData.user.name,
    business: demoData.user.business,
    city: demoData.user.city,
    tier: demoData.user.tier,
    phone: "+92 300 1234567"
  },
  wallet: {
    id: "demo-wallet",
    qrId: "AOHRA-DEMO-WALLET"
  },
  balances: demoData.balances,
  summary: demoData.summary,
  transactions: demoData.transactions,
  chart: demoData.chart,
  categories: demoData.categories,
  pendingPayments: demoData.pendingPayments,
  contacts: [
    {
      id: "demo-contact",
      name: "Family Test User",
      phone: "+92 300 2222222",
      label: "Family",
      userId: "family-test-user"
    }
  ],
  notifications: [],
  paymentLink: demoData.paymentLink,
  paymentReceived: false,
  testMode: true
};

export const simulatedPayment = {
  title: "Received via QR payment",
  amount: 8750,
  time: "Just now"
};

export function applySimulatedPayment(state: DemoState): DemoState {
  if (state.paymentReceived) return state;

  const newTransaction: Transaction = {
    id: 101,
    title: simulatedPayment.title,
    time: simulatedPayment.time,
    type: "in",
    amount: simulatedPayment.amount,
    group: "Today"
  };

  return {
    ...state,
    balances: {
      ...state.balances,
      total: state.balances.total + simulatedPayment.amount,
      available: state.balances.available + simulatedPayment.amount
    },
    summary: {
      ...state.summary,
      moneyIn: state.summary.moneyIn + simulatedPayment.amount,
      todayIn: state.summary.todayIn + simulatedPayment.amount
    },
    transactions: [newTransaction, ...state.transactions],
    chart: state.chart.map((bar, index) =>
      index === state.chart.length - 1 ? { ...bar, in: Math.min(bar.in + 18, 92) } : bar
    ),
    paymentReceived: true
  };
}
