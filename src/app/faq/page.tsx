"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion } from "@/components/ui/accordion";
import { EmptyState } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/reveal";
import { faqCategories, faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

const ALL = "All";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => {
      const inCategory = activeCategory === ALL || f.category === activeCategory;
      const inSearch =
        q === "" ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q);
      return inCategory && inSearch;
    });
  }, [activeCategory, query]);

  const groups = useMemo(
    () =>
      faqCategories
        .map((cat) => ({
          category: cat,
          items: filtered.filter((f) => f.category === cat),
        }))
        .filter((g) => g.items.length > 0),
    [filtered]
  );

  return (
    <>
      <PageHeader
        label="Help Center"
        title="Frequently Asked Questions"
        description="Shipping, sizing, returns, and how your purchase turns into impact. If it&rsquo;s not answered here, we&rsquo;re one message away."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="container-mrkn py-14 sm:py-20" aria-label="Frequently asked questions">
        <div className="mx-auto max-w-3xl">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" aria-hidden />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions and answers"
              aria-label="Search FAQs"
              className="pl-11"
            />
          </div>

          {/* Category tabs */}
          <div
            className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="FAQ categories"
          >
            {[ALL, ...faqCategories].map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "shrink-0 whitespace-nowrap border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ease-luxe",
                    active
                      ? "border-jet bg-jet text-paper"
                      : "border-jet/15 text-stone hover:border-jet hover:text-jet"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grouped results */}
          <div className="mt-14">
            {groups.length === 0 ? (
              <EmptyState
                icon={<SearchX className="h-8 w-8" aria-hidden />}
                title="No answers found."
                description={`Nothing matched “${query}”. Try a different keyword, or send us a message and we’ll answer directly.`}
                action={<Button href="/contact" variant="outline">Contact Us</Button>}
              />
            ) : (
              <div className="space-y-16">
                {groups.map((group, i) => (
                  <Reveal key={group.category} delay={i * 0.05}>
                    <section aria-label={group.category}>
                      <p className="micro-label mb-6 text-stone">{group.category}</p>
                      <Accordion
                        items={group.items.map((f) => ({ question: f.question, answer: f.answer }))}
                      />
                    </section>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="dark-section bg-jet py-16 text-paper sm:py-24" aria-label="Contact support">
        <div className="container-mrkn text-center">
          <p className="micro-label mb-4 text-white/50">Support</p>
          <h2 className="heading-lg">Still need help?</h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/60">
            Our team in Makati reads every message. Reach out and we&rsquo;ll get back to you within 48 hours.
          </p>
          <div className="mt-10">
            <Button href="/contact" variant="inverted" size="lg">Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
