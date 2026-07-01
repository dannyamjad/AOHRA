"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { premiumTransition } from "@/components/app/AppPrimitives";

export function Toast({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ ...premiumTransition, duration: 0.24 }}
          className="absolute bottom-24 left-5 right-5 z-50 flex min-h-14 items-center gap-3 rounded-app border border-white/10 bg-[#071D18]/96 px-4 py-3 text-sm font-black text-ivory shadow-[0_20px_42px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          role="status"
          aria-live="polite"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-success/14 text-emerald-success">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
