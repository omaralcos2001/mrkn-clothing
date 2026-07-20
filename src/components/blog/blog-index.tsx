"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { BlogCard } from "@/components/shared/cards";
import { EmptyState } from "@/components/ui/misc";
import { Pagination } from "@/components/ui/pagination";
import { Reveal } from "@/components/ui/reveal";
import type { BlogArticle } from "@/data/types";
import { cn } from "@/lib/utils";

const PER_PAGE = 9;

export function BlogIndex({ articles, categories }: { articles: BlogArticle[]; categories: string[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const inCategory = category === "All" || a.category === category;
      const inQuery =
        q === "" || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [articles, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div>
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Filter articles by category"
        >
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={cn(
                "shrink-0 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ease-luxe",
                category === cat
                  ? "border-jet bg-jet text-paper"
                  : "border-jet/15 text-stone hover:border-jet hover:text-jet"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex w-full max-w-xs items-center gap-3 border-b border-jet/20 pb-2 transition-colors focus-within:border-jet">
          <Search className="h-4 w-4 shrink-0 text-stone" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search the Journal"
            aria-label="Search articles"
            className="w-full bg-transparent py-1 text-sm text-jet placeholder:text-stone focus:outline-none"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<SearchX className="h-8 w-8" aria-hidden />}
          title="Nothing found"
          description="No articles match your search. Try another keyword or browse a different category."
        />
      ) : (
        <>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8" aria-live="polite">
            {visible.map((article, i) => (
              <Reveal key={article.slug} delay={Math.min(i, 5) * 0.05}>
                <BlogCard article={article} />
              </Reveal>
            ))}
          </div>
          <Pagination page={safePage} totalPages={totalPages} onChange={setPage} className="mt-16" />
        </>
      )}
    </div>
  );
}
