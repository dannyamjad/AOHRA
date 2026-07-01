"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowLeft, Info, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { PhoneStatusBar } from "./PhoneStatusBar";

export const premiumTransition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
};

export const listItemTransition = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
};

export function ScreenChrome({
  title,
  onBack,
  action,
  children,
  heroClassName
}: {
  title: string;
  onBack?: () => void;
  action?: ReactNode;
  children?: ReactNode;
  heroClassName?: string;
}) {
  return (
    <div className={cn("shrink-0 money-gradient pb-4", heroClassName)}>
      <PhoneStatusBar />
      <div className="flex items-center justify-between px-5 pt-4 text-ivory">
        {onBack ? (
          <IconButton label="Back home" onClick={onBack} icon={ArrowLeft} />
        ) : (
          <span className="h-10 w-10" />
        )}
        <h1 className="text-app-base font-black leading-none tracking-normal">{title}</h1>
        {action ?? <IconButton label="More information" icon={Info} />}
      </div>
      {children}
    </div>
  );
}

export function IconButton({
  label,
  icon: Icon,
  onClick,
  className
}: {
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn("tap grid h-10 w-10 place-items-center rounded-full glass-control hairline text-ivory", className)}
    >
      <Icon className="h-5 w-5" strokeWidth={2.15} />
    </button>
  );
}

export function AppButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  className,
  type = "button"
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger" | "mint";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  icon?: LucideIcon;
  className?: string;
  type?: "button" | "submit";
}) {
  const sizes = {
    sm: "min-h-10 rounded-control px-3 text-xs",
    md: "min-h-11 rounded-control px-4 text-sm",
    lg: "min-h-12 rounded-app px-5 text-sm"
  };
  const variants = {
    primary: "bg-forest-900 text-ivory shadow-control hover:bg-forest-800",
    secondary: "border border-white/12 bg-white/8 text-ivory hover:bg-white/12",
    ghost: "bg-[#F5F7F1] text-ink hover:bg-mint",
    danger: "border border-danger/15 bg-[#FDE8E6] text-danger hover:bg-[#FADBD8]",
    mint: "border border-emerald-brand/20 bg-mint text-emerald-brand hover:bg-[#D4F0E3]"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        "tap inline-flex w-full items-center justify-center gap-2 font-black disabled:cursor-default disabled:opacity-70 disabled:hover:translate-y-0",
        sizes[size],
        variants[variant],
        className
      )}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4" strokeWidth={2.2} /> : null}
      {children}
    </button>
  );
}

export function AppCard({
  children,
  className,
  variant = "panel"
}: {
  children: ReactNode;
  className?: string;
  variant?: "panel" | "light" | "glass";
}) {
  const variants = {
    panel: "app-panel",
    light: "light-card",
    glass: "glass-border"
  };

  return <div className={cn(variants[variant], "rounded-app-lg", className)}>{children}</div>;
}

export function AppInput({
  label,
  icon: Icon,
  value,
  defaultValue,
  onChange,
  inputMode,
  placeholder,
  readOnly = false,
  id,
  className,
  inputClassName,
  type = "text",
  ariaLabel
}: {
  label?: string;
  icon?: LucideIcon;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
  placeholder?: string;
  readOnly?: boolean;
  id?: string;
  className?: string;
  inputClassName?: string;
  type?: string;
  ariaLabel?: string;
}) {
  const control = (
    <span className={cn("flex min-h-12 items-center gap-3 rounded-app border border-ink/10 bg-[#F6F8F2] px-4 text-ink", className)}>
      {Icon ? <Icon className="h-5 w-5 shrink-0 text-emerald-brand" strokeWidth={2.15} /> : null}
      <input
        id={id}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => onChange?.(event.target.value)}
        inputMode={inputMode}
        placeholder={placeholder}
        readOnly={readOnly}
        aria-label={ariaLabel}
        className={cn("min-h-10 min-w-0 flex-1 bg-transparent text-sm font-black text-ink placeholder:text-muted/70", inputClassName)}
      />
    </span>
  );

  if (!label) return control;

  return (
    <label className="grid gap-2 text-xs font-black text-ink/72" htmlFor={id}>
      {label}
      {control}
    </label>
  );
}

export function SectionTitle({
  title,
  subtitle,
  action
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-app-base font-black leading-tight tracking-normal text-ink">{title}</h2>
        {subtitle ? <p className="mt-1 text-app-xs font-semibold text-muted">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative -mt-1 flex-1 overflow-y-auto rounded-t-[30px] px-4 pb-28 pt-4 text-ink scrollbar-hide screen-sheet", className)}>
      {children}
    </div>
  );
}

export function EmptyState({ title, body, icon: Icon }: { title: string; body: string; icon: LucideIcon }) {
  return (
    <div className="mx-auto mt-16 max-w-[230px] text-center">
      <div className="app-panel mx-auto grid h-16 w-16 place-items-center rounded-app-lg text-emerald-brand">
        <Icon className="h-7 w-7" strokeWidth={2.1} />
      </div>
      <p className="mt-4 text-app-base font-black">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export function StatTile({
  label,
  value,
  icon: Icon,
  tone = "neutral"
}: {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  tone?: "neutral" | "success" | "danger" | "gold";
}) {
  const tones = {
    neutral: "bg-[#F6F8F2] text-ink",
    success: "bg-mint text-emerald-brand",
    danger: "bg-[#FDE8E6] text-danger",
    gold: "bg-[#FFF7E7] text-gold"
  };

  return (
    <div className={cn("rounded-app p-3", tones[tone])}>
      <p className="flex items-center gap-1.5 text-app-xs font-black">
        {Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={2.2} /> : null}
        {label}
      </p>
      <p className="mt-1 text-app-lg font-black">{value}</p>
    </div>
  );
}

export function ActionTile({
  label,
  icon: Icon,
  onClick,
  className
}: {
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("tap app-panel flex h-20 flex-col items-center justify-center gap-2 rounded-app text-center text-[10px] font-black text-ink", className)}
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-mint text-emerald-brand shadow-[0_8px_18px_rgba(16,35,30,0.08)]">
        <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">{label}</span>
    </button>
  );
}

export function ListRow({
  title,
  subtitle,
  icon: Icon,
  meta,
  tone = "neutral",
  onClick
}: {
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  meta?: ReactNode;
  tone?: "neutral" | "success" | "danger" | "gold";
  onClick?: () => void;
}) {
  const iconTone = {
    neutral: "bg-[#F6F8F2] text-ink",
    success: "bg-mint text-emerald-brand",
    danger: "bg-[#FDE8E6] text-danger",
    gold: "bg-[#FFF7E7] text-gold"
  };
  const content = (
    <>
      <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-control", iconTone[tone])}>
        <Icon className="h-5 w-5" strokeWidth={2.15} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-app-sm font-black text-ink">{title}</span>
        {subtitle ? <span className="block truncate text-app-xs font-semibold text-muted">{subtitle}</span> : null}
      </span>
      {meta ? <span className="shrink-0 text-xs font-black">{meta}</span> : null}
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="tap app-panel flex w-full items-center gap-3 rounded-app p-3 text-left">
        {content}
      </button>
    );
  }

  return <div className="app-panel flex w-full items-center gap-3 rounded-app p-3 text-left">{content}</div>;
}
