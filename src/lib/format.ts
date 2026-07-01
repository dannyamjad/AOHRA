export function formatPKR(value: number, compact = false) {
  const amount = new Intl.NumberFormat("en-PK", {
    maximumFractionDigits: 0,
    notation: compact ? "compact" : "standard"
  }).format(value);

  return `PKR ${amount}`;
}

export function signedPKR(value: number, type: "in" | "out") {
  return `${type === "in" ? "+" : "-"} ${formatPKR(value)}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
