"use client";

import { ProductCard } from "./product-card";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";

export function ProductGrid({ products, onQuickView, columns = 4, className }: {
  products: Product[];
  onQuickView?: (product: Product) => void;
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className
      )}
    >
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} onQuickView={onQuickView} priority={i < 4} />
      ))}
    </div>
  );
}
