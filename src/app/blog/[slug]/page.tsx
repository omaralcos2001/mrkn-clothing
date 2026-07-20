import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, Facebook, Link2, Twitter } from "lucide-react";
import { BlogCard } from "@/components/shared/cards";
import { Badge, Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterSection } from "@/components/layout/footer";
import { blogArticles, getArticle } from "@/data/blog";
import { manifesto } from "@/data/brand";
import { formatDate, img } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticle(params.slug);
  if (!article) return { title: "Article not found — MRKN" };
  return {
    title: `${article.title} — The Journal — MRKN`,
    description: article.excerpt,
  };
}

const SHARE_LINKS = [
  { icon: Link2, label: "Copy link to this article" },
  { icon: Twitter, label: "Share this article on Twitter" },
  { icon: Facebook, label: "Share this article on Facebook" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ArticlePage({ params }: Props) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const pullQuote = manifesto[0];
  const sameCategory = blogArticles.filter(
    (a) => a.category === article.category && a.slug !== article.slug
  );
  const others = blogArticles.filter(
    (a) => a.category !== article.category && a.slug !== article.slug
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <article>
        {/* Header */}
        <header className="container-mrkn pb-12 pt-14 sm:pt-20">
          <Breadcrumbs
            items={[{ label: "Journal", href: "/blog" }, { label: article.category }]}
            className="mb-10"
          />
          <div className="mx-auto max-w-4xl text-center">
            <Badge>{article.category}</Badge>
            <h1 className="heading-xl mt-8">{article.title}</h1>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-stone">
              <span className="font-medium text-jet">{article.author}</span>
              <span aria-hidden>·</span>
              <span>{article.authorRole}</span>
              <span aria-hidden>·</span>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden>·</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden />
                {article.readingTime} min read
              </span>
            </div>
          </div>
        </header>

        {/* Hero image */}
        <div className="container-mrkn">
          <div className="relative aspect-[16/9] overflow-hidden bg-jet/5">
            <Image
              src={img(article.imageSeed, 1600, 900)}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Body */}
        <div className="container-mrkn py-16 sm:py-24">
          <div className="mx-auto max-w-2xl">
            {article.content.map((paragraph, i) => (
              <div key={i}>
                {i === 3 && (
                  <blockquote className="my-14 border-l-2 border-jet py-2 pl-8 sm:pl-10">
                    <p className="heading-md">&ldquo;{pullQuote}&rdquo;</p>
                    <cite className="micro-label mt-5 block not-italic text-stone">
                      The MRKN Manifesto
                    </cite>
                  </blockquote>
                )}
                <p
                  className={
                    i === 0
                      ? "my-7 text-lg leading-relaxed text-graphite"
                      : "my-7 text-base leading-relaxed text-graphite"
                  }
                >
                  {paragraph}
                </p>
              </div>
            ))}

            {/* Share row */}
            <div className="mt-14 flex items-center justify-between border-t border-jet/10 pt-8">
              <p className="micro-label text-stone">Share this story</p>
              <div className="flex gap-3">
                {SHARE_LINKS.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center border border-jet/15 text-stone transition-colors duration-300 hover:border-jet hover:text-jet"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>

            {/* Author card */}
            <div className="mt-8 flex items-start gap-6 border border-jet/10 p-8">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center bg-jet text-lg font-medium tracking-wide text-paper"
                aria-hidden
              >
                {initials(article.author)}
              </div>
              <div>
                <p className="micro-label text-stone">Written by</p>
                <p className="mt-2 text-lg font-medium tracking-tight">{article.author}</p>
                <p className="mt-1 text-sm text-stone">
                  {article.authorRole} at MRKN. Writing about movement, care, and the slow work of
                  making things better than we found them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="border-t border-jet/10" aria-label="More from the Journal">
        <div className="container-mrkn py-20 sm:py-28">
          <SectionHeading label="Keep Reading" title="More from the Journal." />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <BlogCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
