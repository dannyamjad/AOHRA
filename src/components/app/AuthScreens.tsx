"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronLeft,
  Loader2,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  UserRound
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { cn } from "@/lib/format";
import { premiumTransition } from "./AppPrimitives";
import { PhoneStatusBar } from "./PhoneStatusBar";
import type { AppStage } from "./types";

type AuthScreensProps = {
  stage: AppStage;
  setStage: (stage: AppStage) => void;
  onStartLogin: (phone: string) => Promise<void>;
  onStartSignup: (input: { name: string; phone: string; businessName: string; businessType: string }) => Promise<void>;
  onVerifyOtp: (phone: string, otp: string) => Promise<void>;
};

const businessTypes = ["Small shop", "Freelancer", "Creator", "Service provider"];

export function AuthScreens({ stage, setStage, onStartLogin, onStartSignup, onVerifyOtp }: AuthScreensProps) {
  const [fullName, setFullName] = useState("Daniel");
  const [phone, setPhone] = useState("+92 300 1234567");
  const [businessName, setBusinessName] = useState("Daniel's Studio");
  const [otp, setOtp] = useState("248106");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [businessType, setBusinessType] = useState("Small shop");

  async function continueToOtp() {
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid WhatsApp number.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await onStartLogin(phone);
      setStage("otp");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to start login.");
    } finally {
      setLoading(false);
    }
  }

  async function continueSignup() {
    if (!fullName.trim() || !businessName.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Enter your name, business, and WhatsApp number.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await onStartSignup({ name: fullName, phone, businessName, businessType });
      setStage("onboarding");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to create test account.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    if (otp.replace(/\D/g, "").length !== 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await onVerifyOtp(phone, otp);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to verify OTP.");
    } finally {
      setLoading(false);
    }
  }

  if (stage === "welcome") {
    return (
      <AuthShell>
        <div className="flex h-full flex-col px-6 pb-7 pt-8">
          <div className="flex items-center gap-3">
            <BrandMark size="md" />
            <div>
              <p className="text-base font-black leading-none text-ivory">Money Companion</p>
              <p className="mt-1 text-[10px] font-bold uppercase text-ivory/48">Beta</p>
            </div>
          </div>
          <div className="mt-auto">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...premiumTransition, duration: 0.5 }}>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-success/20 bg-emerald-success/10 px-3 py-1.5 text-xs font-black text-[#82E896]">
                <Sparkles className="h-3.5 w-3.5" />
                Beta access for independent earners
              </p>
              <h1 className="mt-5 text-[42px] font-black leading-[1.05] tracking-normal text-ivory">
                Your money.
                <br />
                Your way.
              </h1>
              <p className="mt-4 max-w-[280px] text-base font-semibold leading-relaxed text-ivory/70">
                Get paid, know your money, and manage everyday payments with confidence.
              </p>
            </motion.div>
            <div className="mt-8 grid gap-3">
              <PrimaryButton onClick={() => setStage("login")}>Log in</PrimaryButton>
              <SecondaryButton onClick={() => setStage("signup")}>Create beta account</SecondaryButton>
            </div>
          </div>
        </div>
      </AuthShell>
    );
  }

  if (stage === "signup") {
    return (
      <AuthShell title="Create account" onBack={() => setStage("welcome")}>
        <div className="px-5 pb-8 pt-6">
          <h1 className="text-[28px] font-black leading-tight text-ivory">Tell us about you</h1>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ivory/68">A short beta profile helps tailor the demo experience.</p>
          <div className="mt-6 grid gap-3">
            <Field label="Full name" icon={UserRound} value={fullName} onChange={setFullName} />
            <Field label="WhatsApp number" icon={MessageCircle} value={phone} onChange={setPhone} inputMode="tel" />
            <Field label="Business name" icon={Store} value={businessName} onChange={setBusinessName} />
            <label className="grid gap-2 text-xs font-black text-ivory/72">
              Business type
              <div className="grid grid-cols-2 gap-2">
                {businessTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBusinessType(type)}
                    className={cn(
                      "tap min-h-12 rounded-app border px-3 text-left text-xs font-black",
                      businessType === type
                        ? "border-emerald-success/30 bg-emerald-success/16 text-ivory"
                        : "border-white/10 bg-white/8 text-ivory/68"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </label>
            <ErrorMessage message={error} />
            <PrimaryButton onClick={continueSignup} loading={loading}>
              Continue
            </PrimaryButton>
            <button type="button" onClick={() => setStage("login")} className="tap py-2 text-sm font-black text-ivory/70">
              I already have access
            </button>
          </div>
        </div>
      </AuthShell>
    );
  }

  if (stage === "onboarding") {
    return (
      <AuthShell title="Set up" onBack={() => setStage("signup")}>
        <div className="flex h-full flex-col px-5 pb-8 pt-6">
          <h1 className="text-[28px] font-black leading-tight text-ivory">Ready for beta</h1>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ivory/68">
            Your demo account is configured for receiving payments and tracking money.
          </p>
          <div className="mt-7 grid gap-3">
            {[
              { title: "Secure login", body: "OTP-based access for the demo.", icon: LockKeyhole },
              { title: "Get paid fast", body: "QR and payment link ready.", icon: MessageCircle },
              { title: "Know your money", body: "Insights update as payments arrive.", icon: BriefcaseBusiness }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-border flex items-center gap-3 rounded-app-lg p-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control bg-emerald-success/12 text-[#95EAA6]">
                    <Icon className="h-5 w-5" strokeWidth={2.15} />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-ivory">{item.title}</span>
                    <span className="block text-xs font-semibold text-ivory/58">{item.body}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-auto">
            <PrimaryButton onClick={() => setStage("otp")}>Verify test OTP</PrimaryButton>
          </div>
        </div>
      </AuthShell>
    );
  }

  if (stage === "otp") {
    return (
      <AuthShell title="Verify" onBack={() => setStage("login")}>
        <div className="px-5 pb-8 pt-6">
          <h1 className="text-[28px] font-black leading-tight text-ivory">Enter OTP</h1>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ivory/68">We sent a 6-digit demo code to {phone}.</p>
          <div className="mt-7 grid gap-4">
            <input
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              inputMode="numeric"
              maxLength={6}
              aria-label="One-time password"
              className="min-h-16 rounded-app-lg border border-white/10 bg-white/10 px-5 text-center text-[30px] font-black tracking-[0.22em] text-ivory"
            />
            <ErrorMessage message={error} />
            <PrimaryButton onClick={verifyOtp} loading={loading}>
              Verify and continue
            </PrimaryButton>
            <p className="text-center text-xs font-bold text-ivory/48">Demo code: 248106</p>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Log in" onBack={() => setStage("welcome")}>
      <div className="px-5 pb-8 pt-6">
        <h1 className="text-[28px] font-black leading-tight text-ivory">Welcome back</h1>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-ivory/68">Continue with your WhatsApp number to open the beta demo.</p>
        <div className="mt-7 grid gap-4">
          <Field label="WhatsApp number" icon={MessageCircle} value={phone} onChange={setPhone} inputMode="tel" />
          <ErrorMessage message={error} />
          <PrimaryButton onClick={continueToOtp} loading={loading}>
            Continue
          </PrimaryButton>
          <button type="button" onClick={() => setStage("signup")} className="tap py-2 text-sm font-black text-ivory/70">
            New to the beta? Create account
          </button>
        </div>
      </div>
    </AuthShell>
  );
}

function AuthShell({
  children,
  title,
  onBack
}: {
  children: ReactNode;
  title?: string;
  onBack?: () => void;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden money-gradient">
      <PhoneStatusBar />
      {title ? (
        <div className="flex items-center justify-between px-5 pt-4 text-ivory">
          <button type="button" onClick={onBack} className="tap grid h-10 w-10 place-items-center rounded-full glass-control hairline" aria-label="Back">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p className="text-app-base font-black">{title}</p>
          <span className="h-10 w-10" />
        </div>
      ) : null}
      <AnimatePresence mode="wait">
        <motion.div
          key={title ?? "welcome"}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={premiumTransition}
          className="min-h-0 flex-1 overflow-y-auto scrollbar-hide"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  defaultValue,
  value,
  onChange,
  inputMode
}: {
  label: string;
  icon: typeof UserRound;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
}) {
  return (
    <label className="grid gap-2 text-xs font-black text-ivory/72">
      {label}
      <span className="flex min-h-12 items-center gap-3 rounded-app border border-white/10 bg-white/10 px-4 text-ivory">
        <Icon className="h-5 w-5 shrink-0 text-[#95EAA6]" strokeWidth={2.15} />
        <input
          value={value}
          defaultValue={defaultValue}
          onChange={(event) => onChange?.(event.target.value)}
          inputMode={inputMode}
          className="min-h-10 min-w-0 flex-1 bg-transparent text-sm font-black text-ivory placeholder:text-ivory/36"
        />
      </span>
    </label>
  );
}

function PrimaryButton({ children, onClick, loading = false }: { children: ReactNode; onClick: () => void; loading?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="tap flex min-h-12 w-full items-center justify-center gap-2 rounded-app bg-emerald-brand px-5 text-sm font-black text-ivory shadow-[0_18px_36px_rgba(0,141,85,0.28)] disabled:opacity-70"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
      {!loading ? <ArrowRight className="h-4 w-4" /> : null}
    </button>
  );
}

function SecondaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="tap flex min-h-12 w-full items-center justify-center gap-2 rounded-app border border-white/12 bg-white/8 px-5 text-sm font-black text-ivory"
    >
      {children}
      <ShieldCheck className="h-4 w-4" />
    </button>
  );
}

function ErrorMessage({ message }: { message: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="rounded-control border border-danger/20 bg-danger/12 px-4 py-3 text-xs font-black text-[#FFB7B2]"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
