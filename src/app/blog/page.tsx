import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/shared/cards";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/layout/page-header";
import { NewsletterSection } from "@/components/layout/footer";
import { BlogIndex } from "@/components/blog/blog-index";
import { blogArticles, blogCategories } from "@/data/blog";

export const metadata: Metadata = {
  title: "The Journal — MRKN",
  description:
    "Stories on running, mental health, animal welfare, and the craft behind MRKN. Slow reading for people who move.",
};

function FeaturedSection() {
  const featured = blogArticles.find((a) => a.featured) ?? blogArticles[0];
  const popular = blogArticles.filter((a) => a.slug !== featured.slug).slice(0, 3);

  return (
    <section className="container-mrkn border-b border-jet/10 py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <Reveal>
          <p className="micro-label mb-6 text-stone">Featured</p>
          <BlogCard article={featured} large />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="micro-label mb-6 text-stone">Popular This Month</p>
          <ol className="divide-y divide-jet/10 border-y border-jet/10">
            {popular.map((article, i) => (
              <li key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex items-baseline gap-6 py-6 transition-colors duration-300 hover:bg-jet/[0.03] sm:gap-8"
                >
                  <span className="text-2xl font-medium tracking-tight text-jet/20 transition-colors duration-300 group-hover:text-jet sm:text-3xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-base font-medium tracking-tight transition-colors group-hover:text-stone sm:text-lg">
                      {article.title}
                    </span>
                    <span className="mt-2 block text-xs uppercase tracking-[0.15em] text-stone">
                      {article.category} · {article.readingTime} min read
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export default function BlogPage() {
  return (
    <>
      <PageHeader
        label="The Journal"
        title="The Journal"
        description="Slow reading for people who move. Essays and guides on running, mental health, animal welfare, and the craft behind the brand."
        breadcrumbs={[{ label: "Journal" }]}
      />
      <FeaturedSection />
      <section className="container-mrkn py-16 sm:py-24" aria-label="All articles">
        <BlogIndex articles={blogArticles} categories={blogCategories} />
      </section>
      <NewsletterSection />
    </>
  );
}
