"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";

const FOOTER_COLS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "New Arrivals", href: "/shop?sort=newest" },
      { label: "Best Sellers", href: "/shop?filter=best-sellers" },
      { label: "Collections", href: "/shop" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Movement",
    links: [
      { label: "About MRKN", href: "/about" },
      { label: "Community", href: "/community" },
      { label: "Impact Report", href: "/impact" },
      { label: "Journal", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "My Account", href: "/profile" },
      { label: "Order History", href: "/profile/orders" },
    ],
  },
];

const SOCIALS = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
];

export function NewsletterSection() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");

  return (
    <section className="dark-section bg-jet py-20 text-paper sm:py-28">
      <div className="container-mrkn">
        <div className="mx-auto max-w-2xl text-center">
          <p className="micro-label mb-4 text-white/50">Join the Movement</p>
          <h2 className="heading-lg">Move with us, one email at a time.</h2>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Community run invites, new drops, and impact updates. No noise, no spam — just purpose, monthly.
          </p>
          <form
            className="mx-auto mt-10 flex max-w-md items-center border-b border-white/30 pb-2 transition-colors focus-within:border-paper"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) {
                toast("Welcome to the movement");
                setEmail("");
              }
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="w-full bg-transparent py-2 text-sm text-paper placeholder:text-white/40 focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" className="p-2 transition-transform duration-300 hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="dark-section border-t border-white/10 bg-jet text-paper">
      <div className="container-mrkn py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-semibold tracking-[0.35em]">MRKN</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              A Filipino lifestyle and running apparel brand. Movement for mental health, purchases for animal welfare.
            </p>
            <p className="micro-label mt-8 text-white/40">Move With Purpose</p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors duration-300 hover:border-paper hover:text-paper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="micro-label mb-6 text-white/40">{col.title}</p>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="link-underline text-sm text-white/70 transition-colors hover:text-paper">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-mrkn flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-xs text-white/40">© 2026 MRKN. Designed in Manila. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/faq" className="text-xs text-white/40 transition-colors hover:text-paper">Privacy</Link>
            <Link href="/faq" className="text-xs text-white/40 transition-colors hover:text-paper">Terms</Link>
            <Link href="/faq" className="text-xs text-white/40 transition-colors hover:text-paper">Shipping</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
