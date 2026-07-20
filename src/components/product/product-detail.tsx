"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, PawPrint, X } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { ProductGrid } from "@/components/product/product-grid";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge, Breadcrumbs, RatingStars, SectionHeading } from "@/components/ui/misc";
import { QuantitySelector } from "@/components/ui/pagination";
import { getCategory } from "@/data/products";
import type { Product, Review } from "@/data/types";
import { cn, formatDate, formatPrice, img } from "@/lib/utils";

/* ------------------------------- Size guide ------------------------------ */

const SIZE_GUIDE: { size: string; chest: string; waist: string; length: string }[] = [
  { size: "XS", chest: "86–91", waist: "71–76", length: "66" },
  { size: "S", chest: "91–96", waist: "76–81", length: "68" },
  { size: "M", chest: "96–101", waist: "81–86", length: "70" },
  { size: "L", chest: "101–109", waist: "86–94", length: "72" },
  { size: "XL", chest: "109–117", waist: "94–102", length: "74" },
  { size: "2XL", chest: "117–125", waist: "102–110", length: "76" },
];

function SizeGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-jet/60 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Size guide"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto bg-paper p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close size guide"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-jet transition-colors hover:bg-jet/5"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="micro-label mb-3 text-stone">Fit Reference</p>
            <h2 className="heading-md">Size Guide</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              All measurements are body measurements in centimeters. MRKN pieces are cut with a relaxed,
              true-to-size fit &mdash; size down for a closer fit.
            </p>
            <table className="mt-8 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-jet/15 text-left">
                  <th className="py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.15em] text-stone">Size</th>
                  <th className="py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.15em] text-stone">Chest (cm)</th>
                  <th className="py-3 pr-4 text-[11px] font-medium uppercase tracking-[0.15em] text-stone">Waist (cm)</th>
                  <th className="py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-stone">Length (cm)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((row) => (
                  <tr key={row.size} className="border-b border-jet/10">
                    <td className="py-3 pr-4 font-medium">{row.size}</td>
                    <td className="py-3 pr-4 text-graphite">{row.chest}</td>
                    <td className="py-3 pr-4 text-graphite">{row.waist}</td>
                    <td className="py-3 text-graphite">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------- Gallery -------------------------------- */

function Gallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {/* Thumbnails */}
      <div className="order-2 flex gap-3 sm:order-1 sm:flex-col" role="group" aria-label="Product images">
        {product.imageSeeds.map((seed, i) => (
          <button
            key={seed}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1} of ${product.imageSeeds.length}`}
            aria-current={active === i}
            className={cn(
              "relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-jet/5 transition-opacity sm:w-20",
              active === i ? "ring-1 ring-jet ring-offset-2 ring-offset-paper" : "opacity-60 hover:opacity-100"
            )}
          >
            <Image src={img(seed, 160, 200)} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        ref={frameRef}
        onMouseMove={handleMove}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        className="relative order-1 aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden bg-jet/5 sm:order-2"
      >
        <Image
          key={product.imageSeeds[active]}
          src={img(product.imageSeeds[active], 900, 1125)}
          alt={`${product.name} — image ${active + 1}`}
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 45vw"
          className={cn("object-cover transition-transform duration-500 ease-luxe", zoomed && "scale-150")}
          style={{ transformOrigin: origin }}
        />
        <div className="absolute left-4 top-4 flex flex-col gap-1.5">
          {product.isNew && <Badge>New</Badge>}
          {product.isBestSeller && <Badge variant="light" className="border border-jet/10">Best Seller</Badge>}
          {product.compareAtPrice && <Badge variant="outline" className="bg-paper">Sale</Badge>}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Product detail ---------------------------- */

export function ProductDetail({ product, related, reviews }: {
  product: Product;
  related: Product[];
  reviews: Review[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const wishlisted = isWishlisted(product.slug);
  const category = getCategory(product.category);
  const averageRating =
    reviews.length > 0
      ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
      : product.rating;

  return (
    <div>
      <div className="container-mrkn pt-8 sm:pt-12">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/shop?category=${category.slug}` }] : []),
            { label: product.name },
          ]}
        />
      </div>

      <section className="container-mrkn py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Gallery product={product} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            {category && <p className="micro-label mb-4 text-stone">{category.name}</p>}
            <h1 className="heading-lg">{product.name}</h1>

            <a href="#reviews" className="mt-4 inline-flex items-center gap-2 text-xs text-stone transition-colors hover:text-jet">
              <RatingStars rating={product.rating} />
              <span>
                {product.rating} &middot; {product.reviewCount} reviews
              </span>
            </a>

            <p className="mt-5 text-2xl tracking-tight">
              {product.compareAtPrice && (
                <span className="mr-3 text-lg text-stone line-through">{formatPrice(product.compareAtPrice)}</span>
              )}
              <span className="font-medium">{formatPrice(product.price)}</span>
            </p>

            <p className="mt-6 text-sm leading-relaxed text-stone">{product.description}</p>

            {/* Color */}
            <div className="mt-8">
              <p className="micro-label mb-3 text-stone">
                Color &mdash; <span className="text-jet">{color}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    aria-pressed={color === c}
                    className={cn(
                      "border px-4 py-2.5 text-xs transition-colors",
                      color === c ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <p className="micro-label text-stone">
                  Size &mdash; <span className="text-jet">{size}</span>
                </p>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={cn(
                      "min-w-[3.25rem] border px-3 py-2.5 text-xs transition-colors",
                      size === s ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <QuantitySelector qty={qty} onChange={setQty} />
              <Button
                size="md"
                className="flex-1 sm:min-w-[220px]"
                onClick={() => addToCart(product, size, color, qty)}
              >
                Add to Cart &mdash; {formatPrice(product.price * qty)}
              </Button>
              <button
                onClick={() => toggleWishlist(product.slug)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={wishlisted}
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center border transition-colors",
                  wishlisted ? "border-jet bg-jet text-paper" : "border-jet/15 text-jet hover:border-jet"
                )}
              >
                <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
              </button>
            </div>

            {product.stock <= 10 && (
              <p className="mt-4 text-xs uppercase tracking-[0.15em] text-stone">
                Only {product.stock} left in stock
              </p>
            )}

            {/* Impact note */}
            <div className="mt-8 flex items-start gap-3 border border-jet/10 bg-jet/5 p-4">
              <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-jet" aria-hidden />
              <p className="text-xs leading-relaxed text-graphite">
                A portion of this purchase funds animal rescue shelters across the Philippines. Move with purpose.
              </p>
            </div>

            {/* Accordion */}
            <Accordion
              className="mt-10"
              items={[
                {
                  question: "Features",
                  answer: (
                    <span className="block">
                      {product.features.map((f) => (
                        <span key={f} className="block py-0.5">
                          &mdash; {f}
                        </span>
                      ))}
                    </span>
                  ),
                },
                {
                  question: "Shipping & Returns",
                  answer:
                    "Free shipping on orders over ₱2,500. Metro Manila deliveries arrive within 2–3 business days; provincial orders within 5–7. Unworn items may be returned within 30 days for a full refund or exchange.",
                },
                {
                  question: "Care",
                  answer:
                    "Machine wash cold with like colors. Hang dry in shade — skip the dryer to preserve the technical fibers. Do not iron the reflective details. Wash inside out to keep the matte finish.",
                },
              ]}
            />
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-t border-jet/10 py-14 sm:py-20" aria-label="Customer reviews">
        <div className="container-mrkn">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[320px_1fr] lg:gap-20">
            <div>
              <p className="micro-label mb-4 text-stone">Reviews</p>
              <h2 className="heading-lg">{averageRating}</h2>
              <div className="mt-3 flex items-center gap-2">
                <RatingStars rating={averageRating} />
                <span className="text-xs text-stone">
                  Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </span>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone">
                Verified reviews from runners across the Philippines. Every review helps us build better gear.
              </p>
            </div>

            <div className="divide-y divide-jet/10 border-y border-jet/10">
              {reviews.map((review) => (
                <article key={review.id} className="py-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <RatingStars rating={review.rating} />
                    <h3 className="text-sm font-medium tracking-tight">{review.title}</h3>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">{review.body}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.15em] text-stone">
                    <span className="text-jet">{review.author}</span>
                    {review.verified && (
                      <span className="border border-jet/15 px-2 py-0.5 text-[10px]">Verified Purchase</span>
                    )}
                    <time dateTime={review.date}>{formatDate(review.date)}</time>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-jet/10 py-14 sm:py-20" aria-label="Related products">
          <div className="container-mrkn">
            <SectionHeading label="Keep Exploring" title="You may also like" />
            <ProductGrid products={related} onQuickView={setQuickView} />
          </div>
        </section>
      )}

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
