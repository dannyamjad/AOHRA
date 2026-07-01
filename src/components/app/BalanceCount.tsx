"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { premiumTransition } from "./AppPrimitives";

export function BalanceCount({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(latest))
  );

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.15, ease: premiumTransition.ease });
    return controls.stop;
  }, [count, value]);

  return (
    <span>
      PKR <motion.span>{rounded}</motion.span>
    </span>
  );
}
