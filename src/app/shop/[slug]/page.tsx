import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { getReviewsForProduct } from "@/data/reviews";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Product Not Found — MRKN" };
  return {
    title: `${product.name} — MRKN`,
    description: product.description,
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const reviews = getReviewsForProduct(product.slug);

  return <ProductDetail product={product} related={related} reviews={reviews} />;
}
