import { cn } from "@/lib/format";

type BrandMarkProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16"
};

export function BrandMark({ size = "md", className }: BrandMarkProps) {
  return (
    <div className={cn("relative shrink-0", sizes[size], className)} aria-label="Crescent and star symbol">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-ivory via-[#F2D99C] to-gold" />
      <div className="absolute -right-[18%] -top-[8%] h-[104%] w-[104%] rounded-full bg-forest-950" />
      <svg className="absolute right-[4%] top-[10%] h-[38%] w-[38%] text-ivory" viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M32 4l7.1 14.4L55 20.7 43.5 31.9 46.2 48 32 40.4 17.8 48l2.7-16.1L9 20.7l15.9-2.3L32 4z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
