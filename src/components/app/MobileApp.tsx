"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { AuthScreens } from "./AuthScreens";
import { premiumTransition } from "./AppPrimitives";
import { initialDemoState, simulatedPayment, type DemoState } from "./appState";
import { BottomNav } from "./BottomNav";
import { GetPaidScreen } from "./GetPaidScreen";
import { HomeScreen } from "./HomeScreen";
import { InsightsScreen } from "./InsightsScreen";
import { PhoneFrame } from "./PhoneFrame";
import { ProfileScreen } from "./ProfileScreen";
import { Toast } from "@/components/ui/Toast";
import { TransactionsScreen } from "./TransactionsScreen";
import type { AppStage, ScreenId } from "./types";

function ScreenContent({
  active,
  onNavigate,
  onToast,
  state,
  onPaymentReceived,
  onLogout,
  onSendTransfer
}: {
  active: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onToast: (message: string) => void;
  state: typeof initialDemoState;
  onPaymentReceived: () => Promise<void>;
  onLogout: () => void;
  onSendTransfer: () => Promise<void>;
}) {
  if (active === "paid") {
    return (
      <GetPaidScreen
        onNavigate={onNavigate}
        onToast={onToast}
        onPaymentReceived={onPaymentReceived}
        state={state}
      />
    );
  }
  if (active === "transactions") return <TransactionsScreen onNavigate={onNavigate} state={state} />;
  if (active === "insights") return <InsightsScreen onNavigate={onNavigate} state={state} />;
  if (active === "profile") return <ProfileScreen onNavigate={onNavigate} state={state} onLogout={onLogout} />;
  return <HomeScreen onNavigate={onNavigate} state={state} onSendTransfer={onSendTransfer} />;
}

async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    }
  });
  const payload = (await response.json()) as { ok: boolean; data?: T; message?: string };
  if (!response.ok || !payload.ok) {
    throw new Error(payload.message ?? "Request failed.");
  }
  return payload.data as T;
}

export function MobileApp({
  initialScreen = "home",
  framed = true,
  preview = false
}: {
  initialScreen?: ScreenId;
  framed?: boolean;
  preview?: boolean;
}) {
  const [active, setActive] = useState<ScreenId>(initialScreen);
  const [toast, setToast] = useState<string | null>(null);
  const [stage, setStage] = useState<AppStage>(preview ? "app" : "welcome");
  const [demoState, setDemoState] = useState<DemoState>(initialDemoState);
  const [booting, setBooting] = useState(!preview);

  useEffect(() => {
    if (preview) return;
    let active = true;
    apiRequest<DemoState>("/api/me")
      .then((data) => {
        if (!active) return;
        setDemoState(data);
        setStage("app");
      })
      .catch(() => {
        if (!active) return;
        setStage("welcome");
      })
      .finally(() => {
        if (active) setBooting(false);
      });
    return () => {
      active = false;
    };
  }, [preview]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 1900);
  }

  async function startLogin(phone: string) {
    await apiRequest<{ phone: string; requiresOtp: boolean }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ phone })
    });
  }

  async function startSignup(input: { name: string; phone: string; businessName: string; businessType: string }) {
    await apiRequest<{ phone: string; requiresOtp: boolean }>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(input)
    });
  }

  async function verifyOtp(phone: string, otp: string) {
    const data = await apiRequest<DemoState>("/api/auth/verify", {
      method: "POST",
      body: JSON.stringify({ phone, otp })
    });
    setDemoState(data);
    setActive("home");
    setStage("app");
  }

  async function receivePayment() {
    const data = await apiRequest<DemoState>("/api/qr/pay", {
      method: "POST",
      body: JSON.stringify({ qrId: demoState.wallet.qrId, amount: simulatedPayment.amount })
    });
    setDemoState(data);
  }

  async function sendTransfer() {
    const recipient = demoState.contacts.find((contact) => contact.userId);
    if (!recipient?.userId) {
      showToast("Add a test contact first");
      return;
    }
    try {
      const data = await apiRequest<DemoState>("/api/transfers", {
        method: "POST",
        body: JSON.stringify({ recipientUserId: recipient.userId, amount: 1250 })
      });
      setDemoState(data);
      showToast(`PKR 1,250 sent to ${recipient.name}`);
    } catch (caughtError) {
      showToast(caughtError instanceof Error ? caughtError.message : "Transfer failed");
    }
  }

  async function logout() {
    if (!preview) {
      await apiRequest<{ loggedOut: boolean }>("/api/auth/logout", { method: "POST" });
    }
    setDemoState(initialDemoState);
    setActive("home");
    setStage("welcome");
  }

  const content = (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage === "app" ? active : stage}
          initial={{ opacity: 0, y: 8, scale: 0.992 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.992 }}
          transition={{ ...premiumTransition, duration: 0.24 }}
          className="h-full"
        >
          {stage === "app" ? (
            <ScreenContent
              active={active}
              onNavigate={setActive}
              onToast={showToast}
              state={demoState}
              onPaymentReceived={receivePayment}
              onLogout={logout}
              onSendTransfer={sendTransfer}
            />
          ) : (
            <AuthScreens
              stage={stage}
              setStage={setStage}
              onStartLogin={startLogin}
              onStartSignup={startSignup}
              onVerifyOtp={verifyOtp}
            />
          )}
        </motion.div>
      </AnimatePresence>
      {stage === "app" ? <BottomNav active={active} onChange={setActive} /> : null}
      {!preview ? <Toast message={toast} /> : null}
    </>
  );

  if (booting && !preview) {
    return framed ? <PhoneFrame>{content}</PhoneFrame> : content;
  }

  if (!framed) return content;
  return <PhoneFrame>{content}</PhoneFrame>;
}
