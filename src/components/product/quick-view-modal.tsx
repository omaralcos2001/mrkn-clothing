"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/ui/misc";
import type { Product } from "@/data/types";
import { cn, formatPrice, img } from "@/lib/utils";

export function QuickViewModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addToCart } = useStore();
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]);
      setColor(product.colors[0]);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-jet/60 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-paper sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} aria-label="Close quick view" className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-paper text-jet transition-colors hover:bg-jet hover:text-paper">
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/5] bg-jet/5">
              <Image src={img(product.imageSeeds[0], 640, 800)} alt={product.name} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <div className="mb-2 flex items-center gap-2">
                <RatingStars rating={product.rating} />
                <span className="text-xs text-stone">({product.reviewCount})</span>
              </div>
              <h2 className="heading-md">{product.name}</h2>
              <p className="mt-2 text-lg">
                {product.compareAtPrice && <span className="mr-2 text-stone line-through">{formatPrice(product.compareAtPrice)}</span>}
                {formatPrice(product.price)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone line-clamp-3">{product.description}</p>

              <div className="mt-6">
                <p className="micro-label mb-3 text-stone">Color — {color}</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={cn("border px-4 py-2 text-xs transition-colors", color === c ? "border-jet bg-jet text-paper" : "border-jet/15 hover:border-jet")}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="micro-label mb-3 text-stone">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={cn("min-w-[3rem] border px-3 py-2 text-xs transition-colors", size === s ? "border-jet bg-jet text-paper" : "border-jet/15 hover:border-jet")}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Button onClick={() => { addToCart(product, size, color); onClose(); }}>Add to Cart</Button>
                <Link href={`/shop/${product.slug}`} className="link-underline mx-auto text-xs uppercase tracking-[0.15em]" onClick={onClose}>
                  View Full Details
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
