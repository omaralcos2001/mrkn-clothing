"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useStore } from "@/components/providers/store-provider";
import { ProductGrid } from "@/components/product/product-grid";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";
import { products } from "@/data/products";
import type { Product } from "@/data/types";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [quickView, setQuickView] = useState<Product | null>(null);

  const items = wishlist
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  return (
    <div>
      <PageHeader
        label="Saved"
        title="Wishlist"
        description={
          items.length > 0
            ? `${items.length} ${items.length === 1 ? "piece" : "pieces"} saved for later.`
            : "Pieces you save will live here, quietly waiting."
        }
        breadcrumbs={[{ label: "Wishlist" }]}
      />

      <section className="container-mrkn py-14 sm:py-20">
        {items.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-10 w-10" strokeWidth={1.25} />}
            title="Your wishlist is empty"
            description="Tap the heart on any product to save it here for later."
            action={<Button href="/shop">Explore the Shop</Button>}
          />
        ) : (
          <ProductGrid products={items} onQuickView={setQuickView} />
        )}
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
