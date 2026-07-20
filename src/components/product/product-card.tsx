"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { Badge } from "@/components/ui/misc";
import type { Product } from "@/data/types";
import { cn, formatPrice, img } from "@/lib/utils";

export function ProductCard({ product, onQuickView, priority = false }: {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}) {
  const { toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.slug);

  return (
    <div className="group relative">
      <Link href={`/shop/${product.slug}`} className="block" aria-label={product.name}>
        <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
          <Image
            src={img(product.imageSeeds[0], 640, 800)}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 ease-luxe group-hover:scale-[1.04] group-hover:opacity-0"
          />
          <Image
            src={img(product.imageSeeds[1], 640, 800)}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 transition-all duration-700 ease-luxe group-hover:scale-[1.04] group-hover:opacity-100"
            aria-hidden
          />
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && <Badge>New</Badge>}
            {product.isBestSeller && <Badge variant="light" className="border border-jet/10">Best Seller</Badge>}
            {product.compareAtPrice && <Badge variant="outline" className="bg-paper">Sale</Badge>}
          </div>
        </div>
      </Link>

      {/* Hover actions */}
      <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100">
        <button
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="flex h-9 w-9 items-center justify-center bg-paper text-jet shadow-sm transition-colors hover:bg-jet hover:text-paper"
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
        </button>
        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center bg-paper text-jet shadow-sm transition-colors hover:bg-jet hover:text-paper"
          >
            <Eye className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="text-sm font-medium tracking-tight transition-colors group-hover:text-graphite">{product.name}</h3>
          </Link>
          <p className="mt-1 text-xs text-stone">
            {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}
          </p>
        </div>
        <p className="shrink-0 text-sm">
          {product.compareAtPrice && (
            <span className="mr-2 text-stone line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
          <span className="font-medium">{formatPrice(product.price)}</span>
        </p>
      </div>
    </div>
  );
}
