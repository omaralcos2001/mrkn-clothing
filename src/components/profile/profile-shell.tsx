"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, LogOut, MapPin, Package, Settings, User } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: typeof User;
  /** Match pathname exactly for active state (anchors are never "active"). */
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/profile", icon: User, exact: true },
  { label: "Orders", href: "/profile/orders", icon: Package, exact: true },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Addresses", href: "/profile#addresses", icon: MapPin },
  { label: "Settings", href: "/profile#settings", icon: Settings },
];

export function ProfileShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { toast } = useStore();

  const isActive = (item: NavItem) =>
    Boolean(item.exact) && pathname === item.href;

  return (
    <div className="border-b border-jet/10">
      <div className="container-mrkn py-12 sm:py-16">
        <p className="micro-label mb-4 text-stone">My Account</p>
        <h1 className="heading-lg">Account</h1>
      </div>

      <div className="container-mrkn pb-20 sm:pb-28">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          {/* Sidebar / mobile tab bar */}
          <nav aria-label="Account navigation">
            <ul className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto border-b border-jet/10 px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:border-b-0 lg:border-r lg:px-0 lg:pb-0 lg:pr-8">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                const Icon = item.icon;
                return (
                  <li key={item.label} className="shrink-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 whitespace-nowrap px-4 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ease-luxe",
                        active
                          ? "bg-jet text-paper"
                          : "text-stone hover:bg-jet/5 hover:text-jet"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="shrink-0">
                <button
                  type="button"
                  onClick={() => toast("Signed out — this is a design preview")}
                  className="flex items-center gap-3 whitespace-nowrap px-4 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-stone transition-colors duration-300 ease-luxe hover:bg-jet/5 hover:text-jet"
                >
                  <LogOut className="h-4 w-4" aria-hidden />
                  Sign Out
                </button>
              </li>
            </ul>
          </nav>

          {/* Content */}
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
