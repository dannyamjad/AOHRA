import { Clock3, Headphones, Landmark, ShieldCheck, Smartphone, Zap } from "lucide-react";

const features = [
  {
    title: "Fast & Secure Transactions",
    copy: "Your money, always protected.",
    icon: ShieldCheck
  },
  {
    title: "Bank-level Security",
    copy: "Strong encryption and careful access controls.",
    icon: Landmark
  },
  {
    title: "Instant Payments",
    copy: "Send and receive in seconds.",
    icon: Zap
  },
  {
    title: "Easy for Everyone",
    copy: "Simple to use, powerful to handle.",
    icon: Smartphone
  },
  {
    title: "Proudly Pakistani",
    copy: "Built for independent earners.",
    icon: Clock3
  },
  {
    title: "24/7 Support",
    copy: "Help when you need it.",
    icon: Headphones
  }
];

export function FeatureStrip() {
  return (
    <section className="glass-border mx-auto grid w-full max-w-[1500px] grid-cols-1 overflow-hidden rounded-app-lg md:grid-cols-3 xl:grid-cols-6">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <div key={feature.title} className="flex gap-4 border-white/10 p-5 md:border-r xl:p-6 last:border-r-0">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control border border-[#7EDB8F]/18 bg-[#7EDB8F]/10 text-[#7EDB8F]">
              <Icon className="h-5 w-5" strokeWidth={2.1} />
            </span>
            <div>
              <h3 className="text-app-base font-black leading-tight text-ivory">{feature.title}</h3>
              <p className="mt-2 text-app-sm leading-relaxed text-ivory/66">{feature.copy}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
