"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { products } from "@/data/products";
import { formatPrice, img } from "@/lib/utils";

const SUGGESTIONS = ["Performance Tee", "Run Short", "Recovery Hoodie", "Race Singlet", "Run Cap"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="container-mrkn">
            <div className="flex h-16 items-center justify-between lg:h-[72px]">
              <span className="text-lg font-semibold tracking-[0.35em]">MRKN</span>
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="flex h-10 w-10 items-center justify-center">
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 max-w-3xl sm:mt-20"
            >
              <div className="flex items-center gap-4 border-b border-jet pb-4">
                <Search className="h-6 w-6 text-stone" aria-hidden />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="w-full bg-transparent text-2xl font-medium tracking-tight placeholder:text-stone/50 focus:outline-none sm:text-3xl"
                />
              </div>

              {query.trim().length < 2 ? (
                <div className="mt-10">
                  <p className="micro-label mb-5 text-stone">Popular Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} onClick={() => setQuery(s)} className="border border-jet/15 px-4 py-2 text-xs transition-colors hover:border-jet">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="mt-10 text-sm text-stone">No products found for &ldquo;{query}&rdquo;. Try a different term.</p>
              ) : (
                <ul className="mt-8 divide-y divide-jet/10">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/shop/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex items-center gap-5 py-4"
                      >
                        <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-jet/5">
                          <Image src={img(p.imageSeeds[0], 112, 128)} alt="" fill sizes="56px" className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium tracking-tight group-hover:text-graphite">{p.name}</p>
                          <p className="mt-0.5 text-xs text-stone">{formatPrice(p.price)}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
