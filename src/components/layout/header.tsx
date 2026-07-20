"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/community", label: "Community" },
  { href: "/impact", label: "Impact" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function AnnouncementBar() {
  return (
    <div className="bg-jet text-paper">
      <div className="container-mrkn flex h-9 items-center justify-center">
        <p className="micro-label text-[10px] text-white/80">
          Free shipping over ₱2,500 · Every purchase supports animal rescue
        </p>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-sm transition-all duration-300",
          scrolled ? "border-jet/10" : "border-transparent"
        )}
      >
        <div className="container-mrkn flex h-16 items-center justify-between lg:h-[72px]">
          {/* Mobile menu button */}
          <button
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo */}
          <Link href="/" className="text-xl font-semibold tracking-[0.35em]" aria-label="MRKN home">
            MRKN
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "link-underline text-xs font-medium uppercase tracking-[0.15em] transition-colors",
                  pathname.startsWith(link.href) ? "text-jet after:scale-x-100" : "text-graphite hover:text-jet"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="flex h-10 w-10 items-center justify-center transition-colors hover:text-stone">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link href="/profile" aria-label="Account" className="hidden h-10 w-10 items-center justify-center transition-colors hover:text-stone sm:flex">
              <User className="h-[18px] w-[18px]" />
            </Link>
            <Link href="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`} className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-stone">
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center bg-jet text-[9px] font-medium text-paper">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-stone">
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center bg-jet text-[9px] font-medium text-paper">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-jet/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-[85%] max-w-sm flex-col bg-paper"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex h-16 items-center justify-between border-b border-jet/10 px-5">
                <span className="text-lg font-semibold tracking-[0.35em]">MRKN</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col px-5 py-8" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link href={link.href} className="block py-4 text-2xl font-medium tracking-tight">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto border-t border-jet/10 px-5 py-6">
                <Link href="/login" className="micro-label block py-2 text-stone">Sign In</Link>
                <Link href="/profile" className="micro-label block py-2 text-stone">My Account</Link>
                <Link href="/faq" className="micro-label block py-2 text-stone">Help & FAQ</Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
