"use client";

import { motion } from "framer-motion";
import { BarChart3, ChevronDown, Globe2, Home, QrCode, ReceiptText } from "lucide-react";
import { premiumTransition } from "@/components/app/AppPrimitives";
import { MobileApp } from "@/components/app/MobileApp";
import { QRCodeArt } from "@/components/app/QRCodeArt";
import { BrandMark } from "@/components/ui/BrandMark";
import { BetaForm } from "./BetaForm";
import { FeatureStrip } from "./FeatureStrip";
import type { ScreenId } from "@/components/app/types";

const previewScreens: Array<{ id: ScreenId; label: string; icon: typeof Home }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "paid", label: "Get Paid", icon: QrCode },
  { id: "transactions", label: "Transactions", icon: ReceiptText },
  { id: "insights", label: "Insights", icon: BarChart3 }
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-radial-green">
      <section className="h-[100svh] overflow-hidden lg:hidden">
        <MobileApp />
      </section>

      <section className="hidden min-h-screen px-9 pb-8 pt-6 lg:block">
        <header className="mx-auto flex max-w-[1500px] items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark size="md" />
            <div>
              <p className="text-sm font-black leading-none text-ivory">Money Companion</p>
              <p className="mt-1 text-[10px] font-bold uppercase text-ivory/46">Beta</p>
            </div>
          </div>
          <nav className="flex items-center gap-12 text-base font-bold text-ivory" aria-label="Main navigation">
            {["Features", "Security", "For Business", "About Us", "Support"].map((item) => (
              <a key={item} href={item === "Features" ? "#features" : "#beta"} className="tap rounded-full px-1 py-2 transition hover:text-[#92E39F]">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="tap flex min-h-12 items-center gap-2 rounded-control glass-control px-5 text-sm font-black text-ivory" type="button">
              <Globe2 className="h-5 w-5" />
              PK
              <ChevronDown className="h-4 w-4" />
            </button>
            <a href="#beta" className="tap flex min-h-12 items-center rounded-control bg-emerald-brand px-7 text-sm font-black text-ivory shadow-[0_18px_38px_rgba(0,141,85,0.28)]">
              Join the Beta
            </a>
          </div>
        </header>

        <div className="mx-auto mt-4 grid max-w-[1500px] grid-cols-[300px_minmax(0,1fr)] gap-8 2xl:mt-8 2xl:grid-cols-[340px_minmax(0,1fr)] 2xl:gap-12">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42 }} className="pt-3 2xl:pt-8">
            <div className="inline-flex min-h-10 items-center gap-2 rounded-control border border-emerald-brand/25 bg-emerald-brand/12 px-4 text-xs font-bold text-[#69E982] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] 2xl:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#69E982]" />
              Get paid. Know your money. Grow.
            </div>
            <h1 className="mt-4 text-[34px] font-black leading-[1.12] tracking-normal text-ivory 2xl:mt-7 2xl:text-[44px]">
              Your Money.
              <br />
              Your Way.
              <br />
              <span className="text-emerald-brand">Designed in Pakistan.</span>
              <br />
              Ready for the world.
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-ivory/82 2xl:mt-6 2xl:text-xl">
              Send, receive, pay bills and manage your money with simplicity, security and pride.
            </p>
            <div className="mt-4 flex items-end gap-4 2xl:mt-8">
              <div>
                <QRCodeArt compact />
                <p className="mt-3 text-sm text-ivory/72">Scan to download</p>
              </div>
              <div className="grid gap-3">
                <a href="#beta" className="tap flex h-16 w-40 items-center gap-3 rounded-app border border-white/18 bg-black/42 px-4 text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <span className="text-3xl"></span>
                  <span>
                    <span className="block text-[10px] leading-none">Download on the</span>
                    <span className="text-lg font-black leading-tight">App Store</span>
                  </span>
                </a>
                <a href="#beta" className="tap flex h-16 w-40 items-center gap-3 rounded-app border border-white/18 bg-black/42 px-4 text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <span className="grid h-8 w-8 place-items-center rounded-control bg-emerald-brand text-xs font-black">▶</span>
                  <span>
                    <span className="block text-[10px] leading-none">GET IT ON</span>
                    <span className="text-lg font-black leading-tight">Google Play</span>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-4 gap-4 2xl:gap-6">
            {previewScreens.map((screen, index) => {
              const Icon = screen.icon;
              return (
              <motion.div
                key={screen.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...premiumTransition, delay: 0.08 * index, duration: 0.36 }}
                className="min-w-0"
              >
                <div className="mb-3 flex items-center justify-center gap-3 text-ivory 2xl:mb-5">
                  <span className="grid h-10 w-10 place-items-center rounded-control border border-emerald-success/20 bg-emerald-brand/28 text-[#BFF7C9] shadow-[0_12px_24px_rgba(0,0,0,0.12)]">
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                  <span className="text-base font-black 2xl:text-lg">{screen.label}</span>
                </div>
                <div className="h-[420px] w-[204px] xl:h-[452px] xl:w-[220px] 2xl:h-[520px] 2xl:w-[252px]">
                  <div className="origin-top-left scale-[0.646] xl:scale-[0.696] 2xl:scale-[0.797]">
                    <MobileApp initialScreen={screen.id} preview />
                  </div>
                </div>
              </motion.div>
            );
            })}
          </div>
        </div>

        <div id="features" className="mx-auto mt-4 max-w-[1500px] 2xl:mt-8">
          <FeatureStrip />
        </div>
      </section>

      <section id="beta" className="hidden px-5 py-14 lg:block lg:px-9 lg:py-16">
        <div className="mx-auto grid max-w-[1180px] gap-8 rounded-app-xl border border-white/10 bg-black/24 p-5 shadow-glow backdrop-blur-xl md:grid-cols-[1fr_420px] md:p-8">
          <div className="self-center">
            <BrandMark size="lg" />
            <h2 className="mt-6 max-w-xl text-3xl font-black leading-tight text-ivory md:text-5xl">
              Join the Money Companion beta.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/72 md:text-lg">
              Get paid. Know your money. Grow. Demo beta only; no real money movement, bank account creation, KYC, or stored-value wallet is included.
            </p>
          </div>
          <BetaForm />
        </div>
      </section>
    </main>
  );
}
