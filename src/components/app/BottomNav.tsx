"use client";

import { BarChart3, Home, QrCode, ReceiptText, UserRound } from "lucide-react";
import { cn } from "@/lib/format";
import type { ScreenId } from "./types";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "transactions", label: "Transactions", icon: ReceiptText },
  { id: "paid", label: "Get Paid", icon: QrCode },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: UserRound }
] satisfies Array<{ id: ScreenId; label: string; icon: typeof Home }>;

export function BottomNav({
  active,
  onChange
}: {
  active: ScreenId;
  onChange: (screen: ScreenId) => void;
}) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-30 rounded-t-[30px] border-t border-white/12 bg-[#051612] px-4 pb-3 pt-2 text-ivory shadow-[0_-22px_44px_rgba(0,0,0,0.26)]">
      <div className="grid grid-cols-5 items-end gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className="tap flex min-h-14 flex-col items-center justify-center gap-1 rounded-control text-[9px] font-semibold"
              aria-label={item.label}
              aria-current={selected ? "page" : undefined}
            >
              <span
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border transition",
                  selected
                    ? "border-emerald-success/40 bg-emerald-brand text-ivory shadow-[0_10px_24px_rgba(0,141,85,0.42)]"
                    : "border-white/0 text-ivory/72"
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={selected ? 2.45 : 2.1} />
              </span>
              <span className={cn("leading-none", selected ? "text-ivory" : "text-ivory/62")}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
