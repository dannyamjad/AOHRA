"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, ReceiptText, Search, SlidersHorizontal } from "lucide-react";
import type { TransactionType } from "@/data/demo";
import { cn, signedPKR } from "@/lib/format";
import type { DemoState } from "./appState";
import { EmptyState, IconButton, ListRow, ScreenChrome, Sheet, listItemTransition } from "./AppPrimitives";
import type { ScreenId } from "./types";

type Filter = "all" | TransactionType;

const filters: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All" },
  { id: "in", label: "Money In" },
  { id: "out", label: "Money Out" }
];

export function TransactionsScreen({ onNavigate, state }: { onNavigate: (screen: ScreenId) => void; state: DemoState }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    return ["Today", "Yesterday", "May 10, 2025"]
      .map((group) => ({
        group,
        items: state.transactions.filter((transaction) => {
          const matchesGroup = transaction.group === group;
          const matchesFilter = filter === "all" || transaction.type === filter;
          const matchesQuery = !lowered || transaction.title.toLowerCase().includes(lowered);
          return matchesGroup && matchesFilter && matchesQuery;
        })
      }))
      .filter((group) => group.items.length > 0);
  }, [filter, query, state.transactions]);

  return (
    <div className="flex h-full flex-col bg-forest-950">
      <ScreenChrome
        title="Transactions"
        onBack={() => onNavigate("home")}
        action={<IconButton label="Filter options" icon={SlidersHorizontal} />}
      >
        <div className="mx-4 mt-5 flex min-h-12 items-center gap-2 rounded-app glass-control px-3 text-ivory">
          <Search className="h-4 w-4 text-ivory/70" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search transactions"
            aria-label="Search transactions"
            className="min-h-10 min-w-0 flex-1 bg-transparent text-xs font-semibold text-ivory outline-none placeholder:text-ivory/56"
          />
        </div>
        <div className="mx-4 mt-3 grid grid-cols-3 gap-1 rounded-app border border-white/10 bg-black/18 p-1">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={cn(
                "tap min-h-10 rounded-control px-1 text-[11px] font-black transition",
                filter === item.id
                  ? "bg-emerald-brand text-ivory shadow-[0_10px_24px_rgba(0,141,85,0.34)]"
                  : "text-ivory/64 hover:text-ivory"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </ScreenChrome>
      <Sheet>
        {groups.length ? (
          groups.map((group, groupIndex) => (
            <section key={group.group} className={groupIndex === 0 ? "" : "mt-5"}>
              <h2 className="px-1 text-app-base font-black">{group.group}</h2>
              <div className="mt-2.5 space-y-2.5">
                {group.items.map((transaction, index) => {
                  const incoming = transaction.type === "in";
                  const Icon = incoming ? ArrowDownLeft : ArrowUpRight;
                  return (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...listItemTransition, delay: index * 0.035 }}
                    >
                      <ListRow
                        title={transaction.title}
                        subtitle={transaction.time}
                        icon={Icon}
                        tone={incoming ? "success" : "danger"}
                        meta={
                          <span className={cn(incoming ? "text-emerald-success" : "text-danger")}>
                            {signedPKR(transaction.amount, transaction.type)}
                          </span>
                        }
                      />
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))
        ) : (
          <EmptyState title="No transactions found" body="Try a different search or filter." icon={ReceiptText} />
        )}
      </Sheet>
    </div>
  );
}
