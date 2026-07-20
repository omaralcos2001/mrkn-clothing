"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "./product-card";
import type { Product } from "@/data/types";

export function ProductCarousel({ products, onQuickView }: { products: Product[]; onQuickView?: (product: Product) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    scrollRef.current?.scrollBy({ left: dir * (scrollRef.current.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="absolute -top-16 right-0 hidden gap-2 sm:flex lg:-top-[4.5rem]">
        <button onClick={() => scroll(-1)} aria-label="Scroll left" className="flex h-10 w-10 items-center justify-center border border-jet/15 transition-colors hover:border-jet">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button onClick={() => scroll(1)} aria-label="Scroll right" className="flex h-10 w-10 items-center justify-center border border-jet/15 transition-colors hover:border-jet">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <div ref={scrollRef} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:-mx-0 sm:gap-6 sm:px-0">
        {products.map((p) => (
          <div key={p.slug} className="w-[70vw] shrink-0 snap-start sm:w-[38vw] lg:w-[calc(25%-18px)]">
            <ProductCard product={p} onQuickView={onQuickView} />
          </div>
        ))}
      </div>
    </div>
  );
}
