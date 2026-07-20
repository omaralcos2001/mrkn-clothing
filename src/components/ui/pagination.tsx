"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({ page, totalPages, onChange, className }: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-center gap-2", className)}>
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-10 w-10 items-center justify-center border border-jet/15 transition-colors hover:border-jet disabled:opacity-30"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "h-10 w-10 text-xs font-medium transition-colors",
            p === page ? "bg-jet text-paper" : "border border-jet/15 text-jet hover:border-jet"
          )}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="flex h-10 w-10 items-center justify-center border border-jet/15 transition-colors hover:border-jet disabled:opacity-30"
      >
        <ArrowRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

export function QuantitySelector({ qty, onChange, className }: { qty: number; onChange: (qty: number) => void; className?: string }) {
  return (
    <div className={cn("flex h-12 w-fit items-center border border-jet/15", className)}>
      <button onClick={() => onChange(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="flex h-full w-11 items-center justify-center text-lg transition-colors hover:bg-jet/5">
        −
      </button>
      <span className="w-10 text-center text-sm font-medium" aria-live="polite">{qty}</span>
      <button onClick={() => onChange(qty + 1)} aria-label="Increase quantity" className="flex h-full w-11 items-center justify-center text-lg transition-colors hover:bg-jet/5">
        +
      </button>
    </div>
  );
}
