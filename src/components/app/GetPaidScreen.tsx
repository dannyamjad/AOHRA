"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Copy, Download, MessageCircle, MoreHorizontal, Share2, Smartphone, Sparkles } from "lucide-react";
import { useState } from "react";
import { formatPKR } from "@/lib/format";
import { type DemoState, simulatedPayment } from "./appState";
import { ActionTile, AppButton, AppCard, AppInput, SectionTitle, ScreenChrome, Sheet, premiumTransition } from "./AppPrimitives";
import { QRCodeArt } from "./QRCodeArt";
import type { ScreenId } from "./types";

export function GetPaidScreen({
  onNavigate,
  onToast,
  onPaymentReceived,
  state
}: {
  onNavigate: (screen: ScreenId) => void;
  onToast: (message: string) => void;
  onPaymentReceived: () => Promise<void>;
  state: DemoState;
}) {
  const [qrState, setQrState] = useState<"idle" | "loading" | "ready">("idle");
  const [successVisible, setSuccessVisible] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  function generateQr() {
    if (qrState === "loading") return;
    setQrState("loading");
    window.setTimeout(() => {
      setQrState("ready");
      onToast("QR code ready to share");
    }, 850);
  }

  async function simulatePayment() {
    if (paymentLoading || state.paymentReceived) return;
    setPaymentLoading(true);
    try {
      await onPaymentReceived();
      setSuccessVisible(true);
      onToast(`${formatPKR(simulatedPayment.amount)} received`);
      window.setTimeout(() => {
        setSuccessVisible(false);
        onNavigate("home");
      }, 1900);
    } finally {
      setPaymentLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col bg-forest-950">
      <ScreenChrome title="Get Paid" onBack={() => onNavigate("home")}>
        <div className="px-5 pt-5">
          <p className="max-w-[230px] text-app-sm font-semibold leading-relaxed text-ivory/68">
            Share a QR code or payment link and collect from customers in seconds.
          </p>
        </div>
      </ScreenChrome>
      <Sheet>
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={premiumTransition}
          className="light-card relative grid place-items-center overflow-hidden rounded-app-xl p-5"
        >
          <div className="absolute left-5 top-5 rounded-full bg-mint px-3 py-1 text-[10px] font-black uppercase tracking-normal text-emerald-brand">
            Live beta
          </div>
          <p className="mt-3 text-lg font-black">Your QR Code</p>
          <p className="mt-1 text-xs text-muted">Scan to pay</p>
          <div className="mt-5 rounded-app-xl border border-ink/6 bg-gradient-to-b from-white to-[#F6F8F2] p-3 shadow-[0_24px_44px_rgba(16,35,30,0.12)]">
            <QRCodeArt />
          </div>
          <AppButton
            onClick={generateQr}
            loading={qrState === "loading"}
            icon={qrState === "loading" ? undefined : Sparkles}
            className="mt-5"
          >
            {qrState === "loading" ? "Generating QR" : qrState === "ready" ? "QR Ready" : "Generate QR"}
          </AppButton>
          <AppButton
            onClick={simulatePayment}
            disabled={state.paymentReceived || paymentLoading}
            variant="mint"
            icon={CheckCircle2}
            loading={paymentLoading}
            className="mt-3"
          >
            {state.paymentReceived ? "Payment Received" : "Pay this user (Test)"}
          </AppButton>
          <p className="mt-3 rounded-full bg-[#F6F8F2] px-3 py-1 text-[10px] font-black text-muted">
            Test Mode — no real money is moved.
          </p>
          <div className="mt-5 grid w-full grid-cols-2 gap-2">
            <AppButton variant="ghost" size="sm" icon={Share2}>
              Share
            </AppButton>
            <AppButton variant="ghost" size="sm" icon={Download}>
              Download
            </AppButton>
          </div>
        </motion.section>

        <section className="mt-5">
          <SectionTitle title="Payment Link" subtitle="Share your link to get paid" />
          <AppCard className="mt-3 flex items-center gap-2 p-2">
            <AppInput
              readOnly
              value={state.paymentLink}
              ariaLabel="Payment link"
              inputClassName="text-xs"
              className="min-h-10 flex-1 border-0 bg-transparent px-2"
            />
            <AppButton
              onClick={() => onToast("Payment link copied")}
              size="sm"
              className="w-auto shrink-0"
            >
              Copy
            </AppButton>
          </AppCard>
          <p className="mt-2 px-1 text-[10px] font-bold text-muted">QR ID: {state.wallet.qrId}</p>
        </section>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            { label: "WhatsApp", icon: MessageCircle },
            { label: "SMS", icon: Smartphone },
            { label: "Copy Link", icon: Copy },
            { label: "More", icon: MoreHorizontal }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <ActionTile
                key={item.label}
                label={item.label}
                icon={Icon}
                onClick={() => (item.label === "Copy Link" ? onToast("Payment link copied") : onToast(`${item.label} share ready`))}
                className="h-[76px]"
              />
            );
          })}
        </div>

        <AppCard className="mt-5 p-4">
          <label htmlFor="amount" className="text-sm font-black text-ink">
            Request amount
          </label>
          <p className="mt-1 text-xs text-muted">Enter amount to request</p>
          <AppInput
            id="amount"
            inputMode="decimal"
            placeholder="PKR 0.00"
            className="mt-3"
          />
          <label className="mt-4 flex min-h-12 items-center justify-between rounded-app bg-[#F6F8F2] p-3 text-xs font-black text-ink">
            WhatsApp receipt
            <input type="checkbox" className="peer sr-only" defaultChecked aria-label="WhatsApp receipt" />
            <span className="relative h-7 w-12 rounded-full bg-muted/30 transition peer-checked:bg-emerald-brand peer-checked:[&>span]:translate-x-5">
              <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-[0_4px_10px_rgba(16,35,30,0.18)] transition" />
            </span>
          </label>
          <AppButton
            onClick={() => onToast("Payment request created")}
            className="mt-4 bg-emerald-brand hover:bg-emerald-brand"
          >
            Request Payment
          </AppButton>
        </AppCard>
        {successVisible ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            className="absolute inset-0 z-40 grid place-items-center bg-forest-950/35 px-8 backdrop-blur-sm"
          >
            <div className="light-card grid w-full place-items-center rounded-app-xl p-7 text-center">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: [0.8, 1.08, 1] }}
                transition={{ ...premiumTransition, duration: 0.52 }}
                className="grid h-20 w-20 place-items-center rounded-full bg-emerald-success text-white shadow-[0_24px_42px_rgba(0,168,107,0.28)]"
              >
                <CheckCircle2 className="h-10 w-10" />
              </motion.div>
              <h2 className="mt-5 text-xl font-black text-ink">Payment received</h2>
              <p className="mt-2 text-sm font-bold text-muted">{formatPKR(simulatedPayment.amount)} added to Ali&apos;s balance.</p>
            </div>
          </motion.div>
        ) : null}
      </Sheet>
    </div>
  );
}
