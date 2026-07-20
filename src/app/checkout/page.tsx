"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Check, CreditCard, PawPrint, ShoppingBag, Smartphone, Truck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useStore } from "@/components/providers/store-provider";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/misc";
import type { CartItem } from "@/components/providers/store-provider";
import { cn, formatPrice, img } from "@/lib/utils";

const STEPS = ["Shipping", "Delivery", "Payment", "Review"] as const;

const PROVINCES = [
  "Metro Manila",
  "Cavite",
  "Laguna",
  "Rizal",
  "Bulacan",
  "Batangas",
  "Pampanga",
  "Cebu",
  "Iloilo",
  "Davao del Sur",
];

const FREE_SHIPPING_THRESHOLD = 2500;

type DeliveryMethod = "standard" | "express";
type PaymentMethod = "card" | "gcash" | "cod";

interface ShippingForm {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  province: string;
  postal: string;
}

const EMPTY_FORM: ShippingForm = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  province: "",
  postal: "",
};

function shippingCost(method: DeliveryMethod, subtotal: number) {
  if (method === "express") return 299;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 149;
}

/* --------------------------- Progress indicator -------------------------- */

function StepProgress({ current }: { current: number }) {
  return (
    <ol className="flex items-center" aria-label="Checkout progress">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className={cn("flex items-center", i < STEPS.length - 1 && "flex-1")}>
            <span className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
              <span
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center border text-xs font-medium transition-colors duration-300",
                  done && "border-jet bg-jet text-paper",
                  active && "border-jet text-jet",
                  !done && !active && "border-jet/15 text-stone"
                )}
              >
                {done ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-[10px] uppercase tracking-[0.15em] sm:text-[11px]",
                  active || done ? "text-jet" : "text-stone"
                )}
              >
                {label}
              </span>
            </span>
            {i < STEPS.length - 1 && (
              <span className={cn("mx-3 h-px flex-1 sm:mx-4", done ? "bg-jet" : "bg-jet/15")} aria-hidden />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------ Radio cards ------------------------------ */

function RadioCard({ selected, onSelect, icon, title, meta, description }: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  meta: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      role="radio"
      aria-checked={selected}
      className={cn(
        "flex w-full items-start gap-4 border p-5 text-left transition-colors duration-300",
        selected ? "border-jet" : "border-jet/15 hover:border-jet/40"
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
          selected ? "border-jet" : "border-jet/25"
        )}
        aria-hidden
      >
        {selected && <span className="h-2 w-2 bg-jet" />}
      </span>
      <span className="flex-1">
        <span className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 text-sm font-medium tracking-tight">
            {icon}
            {title}
          </span>
          <span className="text-sm font-medium">{meta}</span>
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-stone">{description}</span>
      </span>
    </button>
  );
}

/* ------------------------------ Summary card ------------------------------ */

function OrderSummary({ cart, subtotal, shipping }: { cart: CartItem[]; subtotal: number; shipping: number }) {
  const total = subtotal + shipping;
  return (
    <div className="border border-jet/10 p-6 sm:p-8">
      <h2 className="micro-label text-jet">Order Summary</h2>
      <ul className="mt-6 space-y-5">
        {cart.map((item) => (
          <li key={`${item.product.slug}-${item.size}-${item.color}`} className="flex items-center gap-4">
            <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden bg-jet/5">
              <Image src={img(item.product.imageSeeds[0], 112, 140)} alt={item.product.name} fill sizes="56px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium tracking-tight">{item.product.name}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-stone">
                {item.color} &middot; {item.size} &middot; &times;{item.qty}
              </p>
            </div>
            <p className="shrink-0 text-xs font-medium">{formatPrice(item.product.price * item.qty)}</p>
          </li>
        ))}
      </ul>
      <dl className="mt-8 space-y-3 border-t border-jet/10 pt-6 text-sm">
        <div className="flex justify-between">
          <dt className="text-stone">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-stone">Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-jet/10 pt-3 text-base font-medium">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <div className="mt-6 flex items-start gap-3 text-stone">
        <PawPrint className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p className="text-xs leading-relaxed">A portion of this order funds animal rescue.</p>
      </div>
    </div>
  );
}

/* -------------------------------- Checkout -------------------------------- */

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, toast } = useStore();

  const [step, setStep] = useState(0); // 0..3 form steps, 4 confirmation
  const [form, setForm] = useState<ShippingForm>(EMPTY_FORM);
  const [delivery, setDelivery] = useState<DeliveryMethod>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const [orderNumber, setOrderNumber] = useState("");
  const [orderTotal, setOrderTotal] = useState(0);

  const shipping = shippingCost(delivery, subtotal);
  const total = subtotal + shipping;

  const set = (field: keyof ShippingForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validateStep = () => {
    if (step === 0) {
      const required: (keyof ShippingForm)[] = ["email", "firstName", "lastName", "phone", "address1", "city", "province", "postal"];
      if (required.some((k) => !form[k].trim())) {
        toast("Please complete all required fields");
        return false;
      }
    }
    if (step === 2 && payment === "card") {
      if (!card.number.trim() || !card.expiry.trim() || !card.cvc.trim()) {
        toast("Please complete your card details");
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, 3));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const placeOrder = () => {
    setOrderNumber(`MRKN-${Math.floor(10000 + Math.random() * 90000)}`);
    setOrderTotal(total);
    setStep(4);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ------------------------------ Confirmation ----------------------------- */

  if (step === 4) {
    return (
      <div>
        <section className="container-mrkn flex flex-col items-center py-24 text-center sm:py-32">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-20 w-20 items-center justify-center border border-jet bg-jet text-paper"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Check className="h-9 w-9" strokeWidth={1.5} aria-hidden />
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="micro-label mt-10 text-stone">Order Confirmed</p>
            <h1 className="heading-lg mt-4">Thank you for moving with purpose</h1>
            <p className="mt-6 text-sm text-stone">
              Order number{" "}
              <span className="font-medium text-jet">{orderNumber}</span>
              {orderTotal > 0 && (
                <>
                  {" "}&middot; Total <span className="font-medium text-jet">{formatPrice(orderTotal)}</span>
                </>
              )}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone">
              A confirmation email is on its way to {form.email || "your inbox"}. Your order will ship within
              1&ndash;2 business days.
            </p>

            <div className="mx-auto mt-10 flex max-w-md items-start gap-3 border border-jet/10 bg-jet/5 p-5 text-left">
              <PawPrint className="mt-0.5 h-4 w-4 shrink-0 text-jet" aria-hidden />
              <p className="text-xs leading-relaxed text-graphite">
                A portion of this order funds animal rescue shelters across the Philippines. Thank you &mdash;
                from us, and from them.
              </p>
            </div>

            <Button href="/shop" size="lg" className="mt-12">
              Continue Shopping
            </Button>
          </motion.div>
        </section>
      </div>
    );
  }

  /* ------------------------------- Empty cart ------------------------------ */

  if (cart.length === 0) {
    return (
      <div>
        <PageHeader label="Secure Checkout" title="Checkout" breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
        <section className="container-mrkn py-14 sm:py-20">
          <EmptyState
            icon={<ShoppingBag className="h-10 w-10" strokeWidth={1.25} />}
            title="Nothing to check out"
            description="Your cart is empty. Add something to it before heading to checkout."
            action={<Button href="/shop">Back to Shop</Button>}
          />
        </section>
      </div>
    );
  }

  /* -------------------------------- Form steps ------------------------------ */

  return (
    <div>
      <PageHeader
        label="Secure Checkout"
        title="Checkout"
        breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]}
      />

      <section className="container-mrkn py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="mx-auto w-full max-w-3xl lg:mx-0">
            <StepProgress current={step} />

            <motion.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12"
            >
              {/* Step 1 — Shipping */}
              {step === 0 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    next();
                  }}
                  noValidate
                >
                  <h2 className="heading-md">Shipping</h2>
                  <p className="mt-2 text-sm text-stone">Where should we send your order?</p>

                  <div className="mt-8 space-y-6">
                    <div>
                      <Label htmlFor="co-email">Email *</Label>
                      <Input id="co-email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="co-first">First Name *</Label>
                        <Input id="co-first" required autoComplete="given-name" placeholder="Juan" value={form.firstName} onChange={set("firstName")} />
                      </div>
                      <div>
                        <Label htmlFor="co-last">Last Name *</Label>
                        <Input id="co-last" required autoComplete="family-name" placeholder="dela Cruz" value={form.lastName} onChange={set("lastName")} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="co-phone">Phone *</Label>
                      <Input id="co-phone" type="tel" required autoComplete="tel" placeholder="0917 123 4567" value={form.phone} onChange={set("phone")} />
                    </div>
                    <div>
                      <Label htmlFor="co-addr1">Street Address *</Label>
                      <Input id="co-addr1" required autoComplete="address-line1" placeholder="Unit, building, street" value={form.address1} onChange={set("address1")} />
                    </div>
                    <div>
                      <Label htmlFor="co-addr2">Apartment, Suite, Etc. (Optional)</Label>
                      <Input id="co-addr2" autoComplete="address-line2" placeholder="Optional" value={form.address2} onChange={set("address2")} />
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                      <div>
                        <Label htmlFor="co-city">City *</Label>
                        <Input id="co-city" required autoComplete="address-level2" placeholder="Makati" value={form.city} onChange={set("city")} />
                      </div>
                      <div>
                        <Label htmlFor="co-province">Province *</Label>
                        <Select id="co-province" required value={form.province} onChange={set("province")}>
                          <option value="" disabled>
                            Select province
                          </option>
                          {PROVINCES.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="co-postal">Postal Code *</Label>
                        <Input id="co-postal" required autoComplete="postal-code" placeholder="1226" value={form.postal} onChange={set("postal")} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <Button href="/cart" variant="ghost" size="md">
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                      Cart
                    </Button>
                    <Button type="submit" size="md">
                      Continue to Delivery
                    </Button>
                  </div>
                </form>
              )}

              {/* Step 2 — Delivery */}
              {step === 1 && (
                <div>
                  <h2 className="heading-md">Delivery</h2>
                  <p className="mt-2 text-sm text-stone">How fast do you need it?</p>

                  <div className="mt-8 space-y-4" role="radiogroup" aria-label="Delivery method">
                    <RadioCard
                      selected={delivery === "standard"}
                      onSelect={() => setDelivery("standard")}
                      icon={<Truck className="h-4 w-4 text-stone" aria-hidden />}
                      title="Standard"
                      meta={subtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : formatPrice(149)}
                      description={`3–5 business days. Free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`}
                    />
                    <RadioCard
                      selected={delivery === "express"}
                      onSelect={() => setDelivery("express")}
                      icon={<Truck className="h-4 w-4 text-stone" aria-hidden />}
                      title="Express"
                      meta={formatPrice(299)}
                      description="1–2 business days within Metro Manila."
                    />
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <Button variant="ghost" size="md" onClick={back}>
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                      Back
                    </Button>
                    <Button size="md" onClick={next}>
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3 — Payment */}
              {step === 2 && (
                <div>
                  <h2 className="heading-md">Payment</h2>
                  <p className="mt-2 text-sm text-stone">
                    This is a design preview &mdash; no payment is processed and no card data is stored.
                  </p>

                  <div className="mt-8 space-y-4" role="radiogroup" aria-label="Payment method">
                    <RadioCard
                      selected={payment === "card"}
                      onSelect={() => setPayment("card")}
                      icon={<CreditCard className="h-4 w-4 text-stone" aria-hidden />}
                      title="Credit / Debit Card"
                      meta=""
                      description="Visa, Mastercard, JCB, and Amex."
                    />
                    {payment === "card" && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-5 border border-jet/10 bg-jet/5 p-5"
                      >
                        <div>
                          <Label htmlFor="co-card">Card Number *</Label>
                          <Input
                            id="co-card"
                            required
                            inputMode="numeric"
                            placeholder="4242 4242 4242 4242"
                            value={card.number}
                            onChange={(e) => setCard((c) => ({ ...c, number: e.target.value }))}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                          <div>
                            <Label htmlFor="co-expiry">Expiry *</Label>
                            <Input
                              id="co-expiry"
                              required
                              placeholder="MM / YY"
                              value={card.expiry}
                              onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value }))}
                            />
                          </div>
                          <div>
                            <Label htmlFor="co-cvc">CVC *</Label>
                            <Input
                              id="co-cvc"
                              required
                              inputMode="numeric"
                              placeholder="123"
                              value={card.cvc}
                              onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value }))}
                            />
                          </div>
                        </div>
                        <p className="text-[11px] uppercase tracking-[0.15em] text-stone">Mock fields &mdash; UI only</p>
                      </motion.div>
                    )}
                    <RadioCard
                      selected={payment === "gcash"}
                      onSelect={() => setPayment("gcash")}
                      icon={<Smartphone className="h-4 w-4 text-stone" aria-hidden />}
                      title="GCash"
                      meta=""
                      description="You will be redirected to GCash to complete payment."
                    />
                    <RadioCard
                      selected={payment === "cod"}
                      onSelect={() => setPayment("cod")}
                      icon={<Truck className="h-4 w-4 text-stone" aria-hidden />}
                      title="Cash on Delivery"
                      meta=""
                      description="Pay in cash when your order arrives."
                    />
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <Button variant="ghost" size="md" onClick={back}>
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                      Back
                    </Button>
                    <Button size="md" onClick={next}>
                      Review Order
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4 — Review */}
              {step === 3 && (
                <div>
                  <h2 className="heading-md">Review</h2>
                  <p className="mt-2 text-sm text-stone">One last look before you place your order.</p>

                  <div className="mt-8 space-y-6">
                    {/* Items */}
                    <div className="border border-jet/10 p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="micro-label text-stone">Items</h3>
                      </div>
                      <ul className="mt-5 divide-y divide-jet/10">
                        {cart.map((item) => (
                          <li key={`${item.product.slug}-${item.size}-${item.color}`} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                            <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden bg-jet/5">
                              <Image src={img(item.product.imageSeeds[0], 112, 140)} alt={item.product.name} fill sizes="56px" className="object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium tracking-tight">{item.product.name}</p>
                              <p className="mt-0.5 text-xs uppercase tracking-[0.1em] text-stone">
                                {item.color} &middot; {item.size} &middot; Qty {item.qty}
                              </p>
                            </div>
                            <p className="shrink-0 text-sm font-medium">{formatPrice(item.product.price * item.qty)}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Address recap */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="border border-jet/10 p-6">
                        <div className="flex items-center justify-between">
                          <h3 className="micro-label text-stone">Ship To</h3>
                          <button onClick={() => setStep(0)} className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet">
                            Edit
                          </button>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-graphite">
                          {form.firstName} {form.lastName}
                          <br />
                          {form.address1}
                          {form.address2 && (
                            <>
                              , {form.address2}
                            </>
                          )}
                          <br />
                          {form.city}, {form.province} {form.postal}
                          <br />
                          {form.phone}
                        </p>
                      </div>
                      <div className="border border-jet/10 p-6">
                        <div className="flex items-center justify-between">
                          <h3 className="micro-label text-stone">Method</h3>
                          <button onClick={() => setStep(1)} className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet">
                            Edit
                          </button>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-graphite">
                          {delivery === "express" ? "Express (1–2 business days)" : "Standard (3–5 business days)"}
                          <br />
                          {payment === "card" ? "Credit / Debit Card" : payment === "gcash" ? "GCash" : "Cash on Delivery"}
                        </p>
                      </div>
                    </div>

                    {/* Totals */}
                    <div className="border border-jet/10 p-6">
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-stone">Subtotal</dt>
                          <dd>{formatPrice(subtotal)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-stone">Shipping</dt>
                          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                        </div>
                        <div className="flex justify-between border-t border-jet/10 pt-3 text-base font-medium">
                          <dt>Total</dt>
                          <dd>{formatPrice(total)}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center justify-between">
                    <Button variant="ghost" size="md" onClick={back}>
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                      Back
                    </Button>
                    <Button size="lg" onClick={placeOrder}>
                      Place Order &mdash; {formatPrice(total)}
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar summary */}
          <aside className="hidden lg:block" aria-label="Order summary">
            <div className="sticky top-28">
              <OrderSummary cart={cart} subtotal={subtotal} shipping={shipping} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
