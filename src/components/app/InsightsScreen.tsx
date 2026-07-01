"use client";

import { motion } from "framer-motion";
import { CalendarDays, ChevronDown, Clock3, TrendingDown, TrendingUp } from "lucide-react";
import { formatPKR } from "@/lib/format";
import type { DemoState } from "./appState";
import { AppCard, ListRow, ScreenChrome, SectionTitle, Sheet, StatTile, premiumTransition } from "./AppPrimitives";
import type { ScreenId } from "./types";

export function InsightsScreen({ onNavigate, state }: { onNavigate: (screen: ScreenId) => void; state: DemoState }) {
  return (
    <div className="flex h-full flex-col bg-forest-950">
      <ScreenChrome title="Insights" onBack={() => onNavigate("home")} action={<span className="h-10 w-10" />}>
        <button
          type="button"
          className="tap mx-auto mt-5 flex min-h-10 items-center gap-2 rounded-control glass-control px-4 text-xs font-black text-ivory"
          aria-label="Select month"
        >
          <CalendarDays className="h-4 w-4" />
          May 2025
          <ChevronDown className="h-4 w-4" />
        </button>
      </ScreenChrome>
      <Sheet>
        <AppCard variant="light" className="p-4">
          <SectionTitle title="Overview" subtitle="This Month" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <StatTile label="Money In" value={formatPKR(state.summary.moneyIn)} icon={TrendingUp} tone="success" />
            <StatTile label="Money Out" value={formatPKR(state.summary.moneyOut)} icon={TrendingDown} tone="danger" />
          </div>
          <div className="relative mt-5 h-36 rounded-app-lg border border-ink/5 bg-[#F6F8F2] px-3 py-4">
            <div className="absolute inset-x-3 top-1/2 h-px bg-ink/10" />
            <div className="absolute inset-x-3 top-4 h-px bg-ink/[0.045]" />
            <div className="absolute inset-x-3 bottom-4 h-px bg-ink/[0.045]" />
            <div className="relative flex h-full items-center gap-2">
              {state.chart.map((bar, index) => (
                <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-center gap-1">
                  <motion.span
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.in / 1.55}%` }}
                    transition={{ ...premiumTransition, delay: index * 0.035, duration: 0.46 }}
                    className="w-full rounded-t-md bg-emerald-success shadow-[0_8px_16px_rgba(0,168,107,0.18)]"
                  />
                  <motion.span
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.out / 1.45}%` }}
                    transition={{ ...premiumTransition, delay: index * 0.035 + 0.05, duration: 0.46 }}
                    className="w-full rounded-b-md bg-danger shadow-[0_8px_16px_rgba(229,72,62,0.16)]"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex justify-between text-[10px] font-bold text-muted">
            <span>1 May</span>
            <span>8 May</span>
            <span>15 May</span>
            <span>22 May</span>
            <span>31 May</span>
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 text-[10px] font-black text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-success" />
              Money in
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-danger" />
              Money out
            </span>
          </div>
        </AppCard>

        <section className="mt-5">
          <SectionTitle
            title="Top Categories"
            subtitle="This Month"
            action={
              <button type="button" className="tap min-h-10 rounded-full px-3 text-xs font-black text-emerald-brand">
                See All
              </button>
            }
          />
          <div className="mt-3 space-y-2.5">
            {state.categories.map((category, index) => (
              <div key={category.name} className="app-panel rounded-app p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-app-sm font-black">{category.name}</p>
                  <p className="text-[11px] font-bold text-muted">{formatPKR(category.amount)}</p>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/8">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${category.percent}%` }}
                      transition={{ ...premiumTransition, delay: index * 0.05, duration: 0.42 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-brand to-emerald-success"
                    />
                  </div>
                  <span className="w-8 text-right text-[10px] font-black text-muted">{category.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <SectionTitle title="Pending payments" />
          <div className="mt-3 space-y-2.5">
            {state.pendingPayments.map((payment) => (
              <ListRow
                key={payment.name}
                title={payment.name}
                subtitle={payment.due}
                icon={Clock3}
                tone="gold"
                meta={<span className="text-ink">{formatPKR(payment.amount)}</span>}
              />
            ))}
          </div>
        </section>
      </Sheet>
    </div>
  );
}
