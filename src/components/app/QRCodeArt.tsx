import { BrandMark } from "@/components/ui/BrandMark";

const activeCells = new Set([
  "0-0",
  "0-1",
  "0-2",
  "0-3",
  "0-4",
  "0-5",
  "0-6",
  "1-0",
  "1-6",
  "2-0",
  "2-2",
  "2-3",
  "2-4",
  "2-6",
  "3-0",
  "3-2",
  "3-3",
  "3-4",
  "3-6",
  "4-0",
  "4-2",
  "4-3",
  "4-4",
  "4-6",
  "5-0",
  "5-6",
  "6-0",
  "6-1",
  "6-2",
  "6-3",
  "6-4",
  "6-5",
  "6-6",
  "0-18",
  "0-19",
  "0-20",
  "0-21",
  "0-22",
  "0-23",
  "0-24",
  "1-18",
  "1-24",
  "2-18",
  "2-20",
  "2-21",
  "2-22",
  "2-24",
  "3-18",
  "3-20",
  "3-21",
  "3-22",
  "3-24",
  "4-18",
  "4-20",
  "4-21",
  "4-22",
  "4-24",
  "5-18",
  "5-24",
  "6-18",
  "6-19",
  "6-20",
  "6-21",
  "6-22",
  "6-23",
  "6-24",
  "18-0",
  "18-1",
  "18-2",
  "18-3",
  "18-4",
  "18-5",
  "18-6",
  "19-0",
  "19-6",
  "20-0",
  "20-2",
  "20-3",
  "20-4",
  "20-6",
  "21-0",
  "21-2",
  "21-3",
  "21-4",
  "21-6",
  "22-0",
  "22-2",
  "22-3",
  "22-4",
  "22-6",
  "23-0",
  "23-6",
  "24-0",
  "24-1",
  "24-2",
  "24-3",
  "24-4",
  "24-5",
  "24-6"
]);

function seededCell(row: number, col: number) {
  if (activeCells.has(`${row}-${col}`)) return true;
  if ((row > 7 && row < 17 && col > 7 && col < 17) || row < 7 || col < 7) return false;
  const value = (row * 11 + col * 17 + row * col * 3) % 9;
  return value === 0 || value === 2 || value === 5;
}

export function QRCodeArt({ compact = false }: { compact?: boolean }) {
  const cells = Array.from({ length: 25 * 25 }, (_, index) => {
    const row = Math.floor(index / 25);
    const col = index % 25;
    return { row, col, on: seededCell(row, col) };
  });

  return (
    <div
      className={`relative grid aspect-square grid-cols-[repeat(25,1fr)] overflow-hidden rounded-app border border-black/5 bg-white p-3 shadow-soft ${
        compact ? "w-32" : "w-44"
      }`}
      role="img"
      aria-label="Demo QR code"
    >
      <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 rounded-tl-[10px] border-l-2 border-t-2 border-emerald-brand/28" />
      <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 rounded-tr-[10px] border-r-2 border-t-2 border-emerald-brand/28" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 rounded-bl-[10px] border-b-2 border-l-2 border-emerald-brand/28" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 rounded-br-[10px] border-b-2 border-r-2 border-emerald-brand/28" />
      {cells.map((cell) => (
        <span key={`${cell.row}-${cell.col}`} className={cell.on ? "rounded-[1px] bg-black" : "bg-white"} />
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-forest-950 shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
          <BrandMark size="sm" />
        </div>
      </div>
    </div>
  );
}
