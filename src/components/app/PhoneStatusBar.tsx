import { BatteryFull, Signal, Wifi } from "lucide-react";

export function PhoneStatusBar() {
  return (
    <div className="flex h-9 items-end justify-between px-6 pb-2 text-[11px] font-bold text-ivory">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-3.5 w-3.5" />
        <Wifi className="h-3.5 w-3.5" />
        <BatteryFull className="h-4 w-4" />
      </div>
    </div>
  );
}
