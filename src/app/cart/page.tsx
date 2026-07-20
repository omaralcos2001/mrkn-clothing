"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PawPrint, ShoppingBag, X } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useStore } from "@/components/providers/store-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/misc";
import { QuantitySelector } from "@/components/ui/pagination";
import { formatPrice, img } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 2500;
const SHIPPING_FEE = 149;

export default function CartPage() {
  const { cart, removeFromCart, updateQty, subtotal, cartCount, toast } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + (cart.length > 0 ? shipping : 0);
  const progress = Math.min(subtotal / FREE_SHIPPING_THRESHOLD, 1) * 100;

  const applyCoupon = () => {
    if (couponInput.trim().toUpperCase() === "MOVE10") {
      setCouponApplied(true);
      toast("Coupon applied");
    } else {
      toast("Invalid coupon");
    }
  };

  return (
    <div>
      <PageHeader
        label="Bag"
        title="Your Cart"
        description={
          cart.length > 0
            ? `${cartCount} ${cartCount === 1 ? "item" : "items"} ready when you are.`
            : undefined
        }
        breadcrumbs={[{ label: "Cart" }]}
      />

      <section className="container-mrkn py-14 sm:py-20">
        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-10 w-10" strokeWidth={1.25} />}
            title="Your cart is empty"
            description="Nothing here yet. Explore the range and find something worth moving in."
            action={<Button href="/shop">Continue Shopping</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
            {/* Line items */}
            <div>
              <ul className="divide-y divide-jet/10 border-y border-jet/10">
                {cart.map((item) => {
                  const key = `${item.product.slug}-${item.size}-${item.color}`;
                  return (
                    <motion.li
                      key={key}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex gap-5 py-8 sm:gap-8"
                    >
                      <Link
                        href={`/shop/${item.product.slug}`}
                        className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden bg-jet/5 sm:w-32"
                        aria-label={item.product.name}
                      >
                        <Image
                          src={img(item.product.imageSeeds[0], 256, 320)}
                          alt={item.product.name}
                          fill
                          sizes="128px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link href={`/shop/${item.product.slug}`} className="text-sm font-medium tracking-tight transition-colors hover:text-graphite">
                              {item.product.name}
                            </Link>
                            <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-stone">
                              {item.color} &middot; {item.size}
                            </p>
                            <p className="mt-1 text-xs text-stone">{formatPrice(item.product.price)} each</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.slug, item.size, item.color)}
                            aria-label={`Remove ${item.product.name} from cart`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center text-stone transition-colors hover:bg-jet/5 hover:text-jet"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                          <QuantitySelector
                            qty={item.qty}
                            onChange={(q) => updateQty(item.product.slug, item.size, item.color, q)}
                            className="h-10"
                          />
                          <p className="text-sm font-medium">{formatPrice(item.product.price * item.qty)}</p>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 flex items-start gap-3 text-stone">
                <PawPrint className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p className="text-xs leading-relaxed">
                  A portion of every purchase funds animal rescue shelters across the Philippines.
                </p>
              </div>
            </div>

            {/* Order summary */}
            <aside aria-label="Order summary">
              <div className="sticky top-28 border border-jet/10 p-6 sm:p-8">
                <h2 className="micro-label text-jet">Order Summary</h2>

                {/* Free shipping progress */}
                <div className="mt-6">
                  <p className="text-xs leading-relaxed text-stone">
                    {subtotal >= FREE_SHIPPING_THRESHOLD ? (
                      <span className="text-jet">You&apos;ve unlocked free shipping.</span>
                    ) : (
                      <>
                        Add <span className="font-medium text-jet">{formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)}</span> more for free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}.
                      </>
                    )}
                  </p>
                  <div className="mt-3 h-1 w-full bg-jet/10" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress toward free shipping">
                    <div className="h-1 bg-jet transition-all duration-500 ease-luxe" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <dl className="mt-8 space-y-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-stone">Subtotal</dt>
                    <dd>{formatPrice(subtotal)}</dd>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between">
                      <dt className="text-stone">Discount (MOVE10)</dt>
                      <dd>&minus;{formatPrice(discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-stone">Shipping</dt>
                    <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-jet/10 pt-4 text-base font-medium">
                    <dt>Total</dt>
                    <dd>{formatPrice(total)}</dd>
                  </div>
                </dl>

                {/* Coupon */}
                <form
                  className="mt-8 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    applyCoupon();
                  }}
                >
                  <Input
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    aria-label="Coupon code"
                    className="h-11 flex-1 text-xs uppercase tracking-[0.1em]"
                    disabled={couponApplied}
                  />
                  <Button type="submit" variant="outline" size="sm" className="h-11" disabled={couponApplied}>
                    {couponApplied ? "Applied" : "Apply"}
                  </Button>
                </form>

                <Button href="/checkout" size="lg" className="mt-6 w-full">
                  Checkout
                </Button>
                <Link href="/shop" className="link-underline mx-auto mt-5 block w-fit text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet">
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
