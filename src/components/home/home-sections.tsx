"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, PawPrint, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter, Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/misc";
import { ProductCarousel } from "@/components/product/product-carousel";
import { ProductGrid } from "@/components/product/product-grid";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { BlogCard, EventCard } from "@/components/shared/cards";
import { bestSellers, categories, collections, newArrivals, products } from "@/data/products";
import { blogArticles } from "@/data/blog";
import { communityEvents } from "@/data/events";
import { impactTotals } from "@/data/impact";
import { testimonials } from "@/data/brand";
import type { Product } from "@/data/types";
import { img } from "@/lib/utils";

/* ---------------------------------- Hero --------------------------------- */

export function Hero() {
  return (
    <section className="dark-section relative flex min-h-[92svh] items-end overflow-hidden bg-jet text-paper">
      <Image
        src={img("mrkn-hero-main", 1920, 1280)}
        alt="Runner at dawn on an empty road"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-jet via-jet/30 to-transparent" aria-hidden />
      <div className="container-mrkn relative pb-20 pt-40 sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="micro-label mb-6 text-white/60"
        >
          Filipino Lifestyle & Running Apparel
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl"
        >
          Move With
          <br />
          Purpose.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-md text-base leading-relaxed text-white/70"
        >
          Apparel that inspires movement, supports mental well-being, and gives every animal a fighting chance. Every step gives hope.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button href="/shop" variant="inverted" size="lg">Shop the Collection</Button>
          <Button href="/about" variant="outline-light" size="lg">Our Story</Button>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------- Featured Collection ------------------------- */

export function FeaturedCollection() {
  const featured = collections[0];
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image
              src={img(featured.imageSeed, 960, 1200)}
              alt={featured.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-luxe hover:scale-[1.03]"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="micro-label mb-4 text-stone">Featured Collection</p>
          <h2 className="heading-lg">{featured.name}</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            {featured.tagline} Designed for the streets of Manila and every quiet morning that follows — technical fabrics, honest pricing, and a donation built into every piece.
          </p>
          <div className="mt-10">
            <Button href="/shop" variant="outline">Explore the Collection</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Category Grid ----------------------------- */

export function CategoryGrid() {
  return (
    <section className="container-mrkn pb-20 sm:pb-28">
      <SectionHeading label="Shop by Category" title="Everything you need to start moving." />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <Reveal key={cat.slug} delay={i * 0.05}>
            <Link href={`/shop?category=${cat.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-jet/5 sm:aspect-[4/4]">
                <Image
                  src={img(cat.imageSeed, 800, 800)}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-jet/20 transition-colors duration-500 group-hover:bg-jet/40" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <h3 className="text-lg font-medium tracking-tight text-paper sm:text-xl">{cat.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-white/70">
                    Shop Now
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Best Sellers ----------------------------- */

export function BestSellers() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const items = bestSellers.length >= 4 ? bestSellers : products.slice(0, 8);
  return (
    <section className="container-mrkn pb-20 sm:pb-28">
      <SectionHeading label="Best Sellers" title="Loved by the community." />
      <ProductCarousel products={items} onQuickView={setQuickView} />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

/* ------------------------------ New Arrivals ------------------------------ */

export function NewArrivals() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const items = newArrivals.length >= 4 ? newArrivals.slice(0, 4) : products.slice(8, 12);
  return (
    <section className="container-mrkn pb-20 sm:pb-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
        <SectionHeading label="Just Landed" title="New arrivals." className="mb-0 lg:mb-0" />
        <Link href="/shop?sort=newest" className="link-underline micro-label mb-1">View All</Link>
      </div>
      <ProductGrid products={items} onQuickView={setQuickView} />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

/* -------------------------------- Why MRKN -------------------------------- */

const PILLARS = [
  { icon: Wind, title: "Movement Heals", description: "We design apparel that removes every excuse between you and your next run — because motion is the most honest medicine we know." },
  { icon: HeartHandshake, title: "Minds Matter", description: "Free community runs, mental health circles, and coaches trained in psychological first aid. The conversation is the point." },
  { icon: PawPrint, title: "Animals Count", description: "A fixed percentage of revenue — not profit — funds shelters, rescues, and adoption drives. Published annually, down to the peso." },
];

export function WhyMrkn() {
  return (
    <section className="dark-section bg-jet py-20 text-paper sm:py-28">
      <div className="container-mrkn">
        <SectionHeading dark label="Why MRKN" title="More than a clothing brand. A movement." align="center" />
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1} className="text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-white/15">
                <pillar.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-xl font-medium tracking-tight">{pillar.title}</h3>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/60">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Mission Split Blocks -------------------------- */

export function MentalHealthSection() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <p className="micro-label mb-4 text-stone">Mental Health</p>
          <h2 className="heading-lg">Run. Recover. Breathe.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            MRKN was born from runs that doubled as therapy. Our free Run &amp; Talk circles pair easy kilometers with honest conversation — no pace requirements, no pressure to share, no cost. Just people, moving through it together.
          </p>
          <div className="mt-10">
            <Button href="/community" variant="outline">Join a Session</Button>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image src={img("mrkn-mental-health", 960, 1200)} alt="Group of runners resting after a community run" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AnimalWelfareSection() {
  return (
    <section className="container-mrkn pb-20 sm:pb-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image src={img("mrkn-animal-welfare", 960, 1200)} alt="Rescued dog at an adoption drive" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="micro-label mb-4 text-stone">Animal Welfare</p>
          <h2 className="heading-lg">Wear compassion. Fund rescue.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            Every purchase funds veterinary care, shelter upkeep, and adoption drives across the Philippines. Over 300 animals have found homes through MRKN events — and we publish every peso donated in our annual Impact Report.
          </p>
          <div className="mt-10">
            <Button href="/impact" variant="outline">See the Impact</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- Impact Statistics --------------------------- */

export function ImpactStats() {
  const stats = [
    { value: impactTotals.totalDonated, prefix: "₱", label: "Donated to animal welfare" },
    { value: impactTotals.animalsHelped, label: "Animals helped" },
    { value: impactTotals.adoptions, suffix: "+", label: "Adoptions facilitated" },
    { value: impactTotals.communityRuns, label: "Community runs held" },
  ];
  return (
    <section className="dark-section bg-jet py-20 text-paper sm:py-28">
      <div className="container-mrkn">
        <SectionHeading dark label="Since 2021" title="Progress, measured one step at a time." />
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
                <Counter value={stat.value} prefix={stat.prefix ?? ""} suffix={stat.suffix ?? ""} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-14">
          <Button href="/impact" variant="outline-light">Read the Full Report</Button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Community Preview --------------------------- */

export function CommunityPreview() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
        <SectionHeading label="Community" title="Run with us this month." className="mb-0 lg:mb-0" />
        <Link href="/community" className="link-underline micro-label mb-1">All Events</Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {communityEvents.slice(0, 3).map((event, i) => (
          <Reveal key={event.id} delay={i * 0.08}>
            <EventCard event={event} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Blog Preview ------------------------------ */

export function BlogPreview() {
  return (
    <section className="container-mrkn pb-20 sm:pb-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
        <SectionHeading label="The Journal" title="Stories worth slowing down for." className="mb-0 lg:mb-0" />
        <Link href="/blog" className="link-underline micro-label mb-1">All Articles</Link>
      </div>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {blogArticles.slice(0, 3).map((article, i) => (
          <Reveal key={article.slug} delay={i * 0.08}>
            <BlogCard article={article} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Testimonials ------------------------------ */

export function Testimonials() {
  return (
    <section className="border-y border-jet/10 bg-paper py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading label="The Community Says" title="Kind words from kind people." align="center" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <Reveal key={t.author} delay={i * 0.06}>
              <figure className="flex h-full flex-col border border-jet/10 p-8">
                <blockquote className="text-base leading-relaxed tracking-tight">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 pt-4">
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="mt-0.5 text-xs text-stone">{t.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Gallery Strip ------------------------------ */

export function GalleryStrip() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading label="@mrkn.ph" title="The movement, in motion." align="center" />
      </div>
      <div className="grid grid-cols-3 gap-1 sm:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <a key={i} href="#" aria-label={`View Instagram post ${i + 1}`} className="group relative aspect-square overflow-hidden bg-jet/5">
            <Image
              src={img(`mrkn-gallery-${i + 1}`, 480, 480)}
              alt=""
              fill
              sizes="(max-width: 640px) 33vw, 16vw"
              className="object-cover transition-all duration-700 ease-luxe group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-jet/0 transition-colors duration-300 group-hover:bg-jet/30" aria-hidden />
          </a>
        ))}
      </div>
    </section>
  );
}
