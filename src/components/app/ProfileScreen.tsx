"use client";

import { Bell, HelpCircle, LogOut, ShieldCheck, Store, UserRound } from "lucide-react";
import { formatPKR } from "@/lib/format";
import type { DemoState } from "./appState";
import { AppButton, AppCard, IconButton, ListRow, ScreenChrome, SectionTitle, Sheet, StatTile } from "./AppPrimitives";
import type { ScreenId } from "./types";

export function ProfileScreen({
  onNavigate,
  state,
  onLogout
}: {
  onNavigate: (screen: ScreenId) => void;
  state: DemoState;
  onLogout: () => void;
}) {
  return (
    <div className="flex h-full flex-col bg-forest-950">
      <ScreenChrome title="Profile" onBack={() => onNavigate("home")} action={<IconButton label="Notifications" icon={Bell} />} />
      <Sheet>
        <AppCard variant="light" className="p-5 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/30 bg-gradient-to-br from-[#FFE6A9] to-[#B57931] text-2xl font-black text-forest-950 shadow-[0_18px_34px_rgba(16,35,30,0.14)]">
            {state.user.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <h1 className="mt-4 text-xl font-black text-ink">{state.user.name}</h1>
          <p className="mt-1 text-sm font-bold text-muted">{state.user.business}</p>
          <div className="mx-auto mt-3 inline-flex rounded-full bg-mint px-3 py-1 text-xs font-black text-emerald-brand">
            {state.user.tier}
          </div>
        </AppCard>

        <section className="mt-5">
          <SectionTitle title="Account overview" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <AppCard className="p-3">
              <p className="text-app-xs font-bold text-muted">Available</p>
              <p className="mt-1 text-base font-black">{formatPKR(state.balances.available)}</p>
            </AppCard>
            <StatTile label="Today earned" value={formatPKR(state.summary.todayIn)} tone="success" />
          </div>
        </section>

        <section className="mt-5">
          <SectionTitle title="Settings" />
          <div className="mt-3 space-y-2.5">
            {[
              { title: "Personal details", body: state.user.city, icon: UserRound },
              { title: "Business profile", body: "Payment link and receipt settings", icon: Store },
              { title: "Security", body: "OTP, device access and privacy", icon: ShieldCheck },
              { title: "Support", body: "Help for beta users", icon: HelpCircle }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <ListRow key={item.title} title={item.title} subtitle={item.body} icon={Icon} tone="success" onClick={() => undefined} />
              );
            })}
          </div>
          <AppButton
            onClick={onLogout}
            variant="danger"
            icon={LogOut}
            className="mt-4"
          >
            Log out of demo
          </AppButton>
        </section>
      </Sheet>
    </div>
  );
}
