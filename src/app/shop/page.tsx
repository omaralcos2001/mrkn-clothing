"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { EmptyState, Skeleton } from "@/components/ui/misc";
import { Pagination } from "@/components/ui/pagination";
import { categories, collections, products } from "@/data/products";
import type { Product } from "@/data/types";
import { cn, formatPrice } from "@/lib/utils";

const PAGE_SIZE = 12;

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "One Size"];
const ALL_COLORS = ["Jet Black", "Off White", "Slate Gray", "Charcoal"];

const PRICE_FLOOR = Math.min(...products.map((p) => p.price));
const PRICE_CEIL = Math.max(...products.map((p) => p.price));

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rating" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

const QUICK_FILTERS = ["new", "sale", "best-sellers"] as const;
type QuickFilter = (typeof QUICK_FILTERS)[number] | null;

interface Filters {
  categories: string[];
  sizes: string[];
  colors: string[];
  collections: string[];
  priceMin: number;
  priceMax: number;
}

const DEFAULT_FILTERS: Filters = {
  categories: [],
  sizes: [],
  colors: [],
  collections: [],
  priceMin: PRICE_FLOOR,
  priceMax: PRICE_CEIL,
};

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/* ----------------------------- Filters panel ----------------------------- */

function FiltersPanel({ filters, setFilters, quickFilter, setQuickFilter, onClearAll }: {
  filters: Filters;
  setFilters: (updater: (prev: Filters) => Filters) => void;
  quickFilter: QuickFilter;
  setQuickFilter: (f: QuickFilter) => void;
  onClearAll: () => void;
}) {
  const activeCount =
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    filters.collections.length +
    (filters.priceMin !== PRICE_FLOOR || filters.priceMax !== PRICE_CEIL ? 1 : 0) +
    (quickFilter ? 1 : 0);

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <p className="micro-label text-jet">Filters</p>
        {activeCount > 0 && (
          <button onClick={onClearAll} className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet">
            Clear All ({activeCount})
          </button>
        )}
      </div>

      {/* Category */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Category</legend>
        <div className="space-y-3">
          {categories.map((c) => (
            <label key={c.slug} className="flex cursor-pointer items-center gap-3 text-sm text-jet">
              <input
                type="checkbox"
                checked={filters.categories.includes(c.slug)}
                onChange={() => setFilters((f) => ({ ...f, categories: toggle(f.categories, c.slug) }))}
                className="h-4 w-4 shrink-0 cursor-pointer appearance-none border border-jet/25 transition-colors checked:border-jet checked:bg-jet"
              />
              <span className={cn("transition-colors", !filters.categories.includes(c.slug) && "text-graphite")}>{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Size</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => (
            <button
              key={s}
              onClick={() => setFilters((f) => ({ ...f, sizes: toggle(f.sizes, s) }))}
              aria-pressed={filters.sizes.includes(s)}
              className={cn(
                "min-w-[2.75rem] border px-3 py-2 text-xs transition-colors",
                filters.sizes.includes(s) ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Color */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Color</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setFilters((f) => ({ ...f, colors: toggle(f.colors, c) }))}
              aria-pressed={filters.colors.includes(c)}
              className={cn(
                "border px-3 py-2 text-xs transition-colors",
                filters.colors.includes(c) ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Price */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Price</legend>
        <div className="flex items-center gap-3">
          <label className="flex-1">
            <span className="sr-only">Minimum price</span>
            <input
              type="number"
              min={PRICE_FLOOR}
              max={filters.priceMax}
              value={filters.priceMin}
              onChange={(e) => setFilters((f) => ({ ...f, priceMin: Number(e.target.value) || PRICE_FLOOR }))}
              className="h-11 w-full border border-jet/15 bg-paper px-3 text-sm text-jet transition-colors focus:border-jet focus:outline-none"
              aria-label="Minimum price"
            />
          </label>
          <span className="text-xs text-stone" aria-hidden>&mdash;</span>
          <label className="flex-1">
            <span className="sr-only">Maximum price</span>
            <input
              type="number"
              min={filters.priceMin}
              max={PRICE_CEIL}
              value={filters.priceMax}
              onChange={(e) => setFilters((f) => ({ ...f, priceMax: Number(e.target.value) || PRICE_CEIL }))}
              className="h-11 w-full border border-jet/15 bg-paper px-3 text-sm text-jet transition-colors focus:border-jet focus:outline-none"
              aria-label="Maximum price"
            />
          </label>
        </div>
        <input
          type="range"
          min={PRICE_FLOOR}
          max={PRICE_CEIL}
          step={10}
          value={filters.priceMax}
          onChange={(e) => setFilters((f) => ({ ...f, priceMax: Math.max(Number(e.target.value), f.priceMin) }))}
          className="mt-4 w-full accent-jet"
          aria-label="Maximum price slider"
        />
        <p className="mt-2 text-xs text-stone">
          {formatPrice(filters.priceMin)} &ndash; {formatPrice(filters.priceMax)}
        </p>
      </fieldset>

      {/* Collection */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Collection</legend>
        <div className="space-y-3">
          {collections.map((c) => (
            <label key={c.slug} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={filters.collections.includes(c.slug)}
                onChange={() => setFilters((f) => ({ ...f, collections: toggle(f.collections, c.slug) }))}
                className="h-4 w-4 shrink-0 cursor-pointer appearance-none border border-jet/25 transition-colors checked:border-jet checked:bg-jet"
              />
              <span className="text-graphite">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Quick filters */}
      <fieldset>
        <legend className="micro-label mb-4 text-stone">Highlights</legend>
        <div className="flex flex-wrap gap-2">
          {([
            ["new", "New Arrivals"],
            ["sale", "On Sale"],
            ["best-sellers", "Best Sellers"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setQuickFilter(quickFilter === value ? null : value)}
              aria-pressed={quickFilter === value}
              className={cn(
                "border px-3 py-2 text-xs transition-colors",
                quickFilter === value ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

/* ------------------------------- Skeleton -------------------------------- */

function ShopSkeleton() {
  return (
    <div>
      <div className="border-b border-jet/10">
        <div className="container-mrkn py-14 sm:py-20">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="mt-8 h-12 w-64 sm:w-96" />
          <Skeleton className="mt-6 h-4 w-72" />
        </div>
      </div>
      <div className="container-mrkn py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_1fr]">
          <div className="hidden space-y-8 lg:block">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-32" />
              </div>
            ))}
          </div>
          <div>
            <div className="mb-8 flex items-center justify-between gap-4">
              <Skeleton className="h-12 w-full max-w-sm" />
              <Skeleton className="h-12 w-48" />
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i}>
                  <Skeleton className="aspect-[4/5] w-full" />
                  <Skeleton className="mt-4 h-4 w-3/4" />
                  <Skeleton className="mt-2 h-3 w-1/3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Shop content ----------------------------- */

function ShopContent() {
  const searchParams = useSearchParams();

  const [filters, setFiltersState] = useState<Filters>(DEFAULT_FILTERS);
  const [quickFilter, setQuickFilter] = useState<QuickFilter>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortValue>("featured");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const setFilters = (updater: (prev: Filters) => Filters) => setFiltersState(updater);

  // Sync from URL params
  useEffect(() => {
    const c = searchParams.get("category");
    if (c && categories.some((x) => x.slug === c)) {
      setFiltersState((f) => ({ ...f, categories: [c] }));
    }
    const s = searchParams.get("sort");
    if (s && SORT_OPTIONS.some((o) => o.value === s)) setSort(s as SortValue);
    const q = searchParams.get("filter");
    if (q && (QUICK_FILTERS as readonly string[]).includes(q)) setQuickFilter(q as QuickFilter);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c))) return false;
      if (filters.collections.length && !filters.collections.includes(p.collection)) return false;
      if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
      if (quickFilter === "new" && !p.isNew) return false;
      if (quickFilter === "sale" && !p.compareAtPrice) return false;
      if (quickFilter === "best-sellers" && !p.isBestSeller) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });

    switch (sort) {
      case "newest":
        return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return [...list].sort(
          (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.rating - a.rating
        );
    }
  }, [filters, quickFilter, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Reset to page 1 whenever the result set changes shape
  useEffect(() => {
    setPage(1);
  }, [filters, quickFilter, query, sort]);

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const clearAll = () => {
    setFiltersState(DEFAULT_FILTERS);
    setQuickFilter(null);
    setQuery("");
  };

  const handlePageChange = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={topRef}>
      <PageHeader
        label="The Full Range"
        title="Shop All"
        description="One hundred quiet essentials for the run and everything after. Every purchase funds animal rescue across the Philippines."
        breadcrumbs={[{ label: "Shop" }]}
      />

      <section className="container-mrkn py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block" aria-label="Product filters">
            <div className="sticky top-28">
              <FiltersPanel
                filters={filters}
                setFilters={setFilters}
                quickFilter={quickFilter}
                setQuickFilter={setQuickFilter}
                onClearAll={clearAll}
              />
            </div>
          </aside>

          <div>
            {/* Toolbar */}
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden />
                <Input
                  type="search"
                  placeholder="Search products"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-11"
                  aria-label="Search products"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="flex h-12 items-center gap-2 border border-jet/15 px-5 text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:border-jet lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden />
                  Filters
                </button>
                <div className="relative">
                  <Select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortValue)}
                    aria-label="Sort products"
                    className="w-48 text-xs uppercase tracking-[0.1em]"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            </div>

            <p className="mb-8 text-xs uppercase tracking-[0.15em] text-stone" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>

            {filtered.length === 0 ? (
              <EmptyState
                icon={<SearchX className="h-10 w-10" strokeWidth={1.25} />}
                title="Nothing matches"
                description="No products fit that combination of filters. Try widening your search or clearing the filters."
                action={
                  <Button variant="outline" onClick={clearAll}>
                    Clear All Filters
                  </Button>
                }
              />
            ) : (
              <motion.div
                key={`${safePage}-${filtered.length}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductGrid products={pageItems} onQuickView={setQuickView} columns={3} />
                <Pagination page={safePage} totalPages={totalPages} onChange={handlePageChange} className="mt-16" />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[80] bg-jet/60 lg:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[85] flex w-full max-w-sm flex-col bg-paper lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Product filters"
            >
              <div className="flex items-center justify-between border-b border-jet/10 px-6 py-5">
                <p className="micro-label">Filters</p>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-jet/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-8">
                <FiltersPanel
                  filters={filters}
                  setFilters={setFilters}
                  quickFilter={quickFilter}
                  setQuickFilter={setQuickFilter}
                  onClearAll={clearAll}
                />
              </div>
              <div className="border-t border-jet/10 p-6">
                <Button className="w-full" onClick={() => setDrawerOpen(false)}>
                  View {filtered.length} {filtered.length === 1 ? "Product" : "Products"}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopContent />
    </Suspense>
  );
}
