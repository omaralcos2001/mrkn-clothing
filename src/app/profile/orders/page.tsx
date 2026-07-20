"use client";

import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { ProfileShell } from "@/components/profile/profile-shell";
import { Button } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/ui/misc";
import { useStore } from "@/components/providers/store-provider";
import { mockOrders } from "@/data/account";
import { formatDate, formatPrice, img } from "@/lib/utils";
import type { Order } from "@/data/types";

function StatusBadge({ status }: { status: Order["status"] }) {
  if (status === "Delivered") return <Badge variant="outline">{status}</Badge>;
  if (status === "In Transit") return <Badge variant="dark">{status}</Badge>;
  return (
    <Badge variant="light" className="border border-jet/20">
      {status}
    </Badge>
  );
}

export default function OrdersPage() {
  const { toast } = useStore();

  return (
    <ProfileShell>
      <div>
        <h2 className="heading-md">Order history.</h2>
        <p className="mt-2 text-sm text-stone">
          Every order, every donation it carried. {mockOrders.length} orders so far.
        </p>
      </div>

      {mockOrders.length === 0 ? (
        <EmptyState
          icon={<Package className="h-8 w-8" aria-hidden />}
          title="No orders yet."
          description="When you place your first order, it will show up here along with its tracking status."
          action={<Button href="/shop">Start Shopping</Button>}
        />
      ) : (
        <div className="mt-10 space-y-6">
          {mockOrders.map((order) => (
            <article key={order.id} className="border border-jet/10" aria-label={`Order ${order.id}`}>
              {/* Header */}
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-jet/10 bg-jet/[0.02] px-6 py-4">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="text-sm font-medium tracking-tight">{order.id}</p>
                  <p className="text-xs text-stone">{formatDate(order.date)}</p>
                </div>
                <StatusBadge status={order.status} />
              </header>

              {/* Items */}
              <ul className="divide-y divide-jet/10">
                {order.items.map((item) => (
                  <li key={`${item.slug}-${item.size}-${item.color}`} className="flex gap-5 px-6 py-5">
                    <Link
                      href={`/shop/${item.slug}`}
                      className="relative block h-24 w-[76px] shrink-0 overflow-hidden bg-jet/5"
                      aria-label={item.name}
                    >
                      <Image
                        src={img(item.imageSeed, 120, 150)}
                        alt={item.name}
                        fill
                        sizes="76px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <p className="truncate text-sm font-medium tracking-tight">{item.name}</p>
                      <p className="mt-1 text-xs text-stone">
                        {item.size} / {item.color} — Qty {item.qty}
                      </p>
                      <p className="mt-2 text-sm">{formatPrice(item.price)}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-jet/10 px-6 py-4">
                <p className="text-sm">
                  <span className="micro-label mr-3 text-stone">Total</span>
                  <span className="font-medium">{formatPrice(order.total)}</span>
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast("Order details are disabled in this preview")}
                  >
                    View details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast("Added to cart — design preview")}
                  >
                    Buy again
                  </Button>
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}
    </ProfileShell>
  );
}
