"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Building2,
  ChevronRight,
  FileText,
  Landmark,
  Package,
  QrCode,
  ReceiptText,
  ScanLine,
  Send,
  Smartphone,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { formatPKR, signedPKR } from "@/lib/format";
import { ActionTile, AppCard, ListRow, premiumTransition } from "./AppPrimitives";
import type { DemoState } from "./appState";
import { BalanceCount } from "./BalanceCount";
import { PhoneStatusBar } from "./PhoneStatusBar";
import type { ScreenId } from "./types";

const quickActions = [
  { label: "Send Money", icon: Send, target: "home" },
  { label: "Get Paid", icon: QrCode, target: "paid" },
  { label: "Mobile Top-up", icon: Smartphone, target: "home" },
  { label: "Scan QR", icon: ScanLine, target: "paid" }
] satisfies Array<{ label: string; icon: typeof Send; target: ScreenId }>;

const actions = [
  { title: "Bank Transfer", subtitle: "To any bank account", icon: Landmark },
  { title: "Pay Bills", subtitle: "Electricity, Gas, Internet", icon: ReceiptText },
  { title: "Buy Packages", subtitle: "Data, Voice, SMS", icon: Package }
];

export function HomeScreen({
  onNavigate,
  state,
  onSendTransfer
}: {
  onNavigate: (screen: ScreenId) => void;
  state: DemoState;
  onSendTransfer: () => void;
}) {
  const initials = state.user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-full flex-col bg-forest-950">
      <div className="relative shrink-0 overflow-hidden money-gradient pb-8">
        <PhoneStatusBar />
        <div className="px-5 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-ivory/70">Good morning,</p>
              <h1 className="mt-0.5 text-[22px] font-black tracking-normal text-ivory">{state.user.name} 👋</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="tap relative grid h-10 w-10 place-items-center rounded-full glass-control text-ivory" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                {state.notifications.some((notification) => !notification.read) ? (
                  <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-forest-950" />
                ) : null}
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-gradient-to-br from-[#FFE6A9] to-[#B57931] text-sm font-black text-forest-950 shadow-[0_12px_24px_rgba(0,0,0,0.18)]">
                {initials}
              </div>
            </div>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={premiumTransition}
            className="mt-5 overflow-hidden rounded-app-xl border border-white/14 bg-white/[0.08] p-4 text-ivory shadow-glow backdrop-blur-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-ivory/72">
                  Test Mode — no real money is moved
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                </p>
                <p className="mt-1 text-[11px] font-bold text-ivory/56">Total Balance</p>
                <div className="mt-2 text-[29px] font-black tracking-normal">
                  <BalanceCount value={state.balances.total} />
                </div>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-full border border-gold/20 bg-[#0B4B3D] text-gold shadow-control">
                <Building2 className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-control border border-white/10 bg-black/14 p-3">
                <p className="text-[10px] text-ivory/62">Available</p>
                <p className="mt-1 text-[11px] font-black">{formatPKR(state.balances.available)}</p>
              </div>
              <div className="rounded-control border border-white/10 bg-black/14 p-3">
                <p className="text-[10px] text-ivory/62">Locked</p>
                <p className="mt-1 text-[11px] font-black">{formatPKR(state.balances.locked)}</p>
              </div>
              <div className="rounded-control border border-emerald-success/20 bg-emerald-success/12 p-3">
                <p className="flex items-center gap-1 text-[10px] text-ivory/62">
                  <TrendingUp className="h-3 w-3 text-emerald-success" />
                  Today
                </p>
                <p className="mt-1 text-[11px] font-black">{formatPKR(state.summary.todayIn)}</p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>

      <div className="-mt-2 flex-1 rounded-t-[30px] px-4 pb-28 pt-4 text-ink screen-sheet">
        <AppCard className="grid grid-cols-4 gap-2 p-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <ActionTile
                key={action.label}
                label={action.label}
                icon={Icon}
                onClick={() => (action.label === "Send Money" ? onSendTransfer() : onNavigate(action.target))}
                className="h-[76px] bg-[#F6F8F2] shadow-none hover:bg-mint"
              />
            );
          })}
        </AppCard>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-app-base font-black">Quick Actions</h2>
          <button type="button" className="tap min-h-10 rounded-full px-3 text-xs font-black text-emerald-brand">
            Edit
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <ListRow
                key={action.title}
                title={action.title}
                subtitle={action.subtitle}
                icon={Icon}
                tone="success"
                meta={<ChevronRight className="h-4 w-4 text-muted" />}
                onClick={() => undefined}
              />
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-app-base font-black">Recent transactions</h2>
          <button type="button" onClick={() => onNavigate("transactions")} className="tap min-h-10 rounded-full px-3 text-xs font-black text-emerald-brand">
            See all
          </button>
        </div>
        <div className="mt-2 space-y-2.5">
          {state.transactions.slice(0, 2).map((transaction) => (
            <ListRow
              key={transaction.id}
              title={transaction.title}
              subtitle={transaction.time}
              icon={FileText}
              meta={
                <span className={transaction.type === "in" ? "text-emerald-success" : "text-danger"}>
                  {signedPKR(transaction.amount, transaction.type)}
                </span>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
