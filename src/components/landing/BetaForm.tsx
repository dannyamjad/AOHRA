"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function BetaForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-app-lg border border-emerald-brand/30 bg-emerald-brand/12 p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-control bg-emerald-brand/18 text-emerald-success">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-3 text-xl font-black text-ivory">Beta request received</h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory/70">
          We’ll contact you on WhatsApp when the demo beta is ready for early users.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label className="grid gap-2 text-sm font-bold text-ivory/78">
        Name
        <input required className="min-h-12 rounded-app border border-white/10 bg-white/9 px-4 text-ivory placeholder:text-ivory/40 focus:border-emerald-brand" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-ivory/78">
        WhatsApp number
        <input
          required
          inputMode="tel"
          className="min-h-12 rounded-app border border-white/10 bg-white/9 px-4 text-ivory placeholder:text-ivory/40 focus:border-emerald-brand"
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-ivory/78">
        Business type
        <select required className="min-h-12 rounded-app border border-white/10 bg-white/9 px-4 text-ivory focus:border-emerald-brand">
          <option className="bg-forest-950">Small shop</option>
          <option className="bg-forest-950">Freelancer</option>
          <option className="bg-forest-950">Creator</option>
          <option className="bg-forest-950">Driver</option>
          <option className="bg-forest-950">Home seller</option>
          <option className="bg-forest-950">Service provider</option>
        </select>
      </label>
      <button type="submit" className="tap mt-2 min-h-12 rounded-app bg-emerald-brand px-5 text-sm font-black text-ivory shadow-[0_18px_36px_rgba(0,141,85,0.26)]">
        Join the Beta
      </button>
    </form>
  );
}
