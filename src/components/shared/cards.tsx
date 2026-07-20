import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/misc";
import type { BlogArticle, CommunityEvent } from "@/data/types";
import { formatDate, img } from "@/lib/utils";

export function BlogCard({ article, large = false }: { article: BlogArticle; large?: boolean }) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-jet/5 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={img(article.imageSeed, large ? 1280 : 800, large ? 800 : 600)}
          alt={article.title}
          fill
          sizes={large ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 640px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.04]"
        />
        <div className="absolute left-4 top-4">
          <Badge variant="light">{article.category}</Badge>
        </div>
      </div>
      <div className="mt-5">
        <div className="flex items-center gap-3 text-xs text-stone">
          <span>{formatDate(article.date)}</span>
          <span aria-hidden>·</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden />{article.readingTime} min read</span>
        </div>
        <h3 className={`mt-3 font-medium tracking-tight transition-colors group-hover:text-stone ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          {article.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone line-clamp-2">{article.excerpt}</p>
        <p className="mt-4 flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em]">
          Read Article <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </p>
      </div>
    </Link>
  );
}

export function EventCard({ event }: { event: CommunityEvent }) {
  const full = event.spotsTaken >= event.spots;
  return (
    <div className="group flex h-full flex-col border border-jet/10 transition-colors duration-300 hover:border-jet">
      <div className="relative aspect-[16/10] overflow-hidden bg-jet/5">
        <Image
          src={img(event.imageSeed, 800, 500)}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.04]"
        />
        <div className="absolute left-4 top-4">
          <Badge variant="light">{event.type}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-medium tracking-tight">{event.title}</h3>
        <div className="mt-4 space-y-2 text-xs text-stone">
          <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" aria-hidden />{formatDate(event.date)} · {event.time}</p>
          <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" aria-hidden />{event.location}</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-stone line-clamp-2">{event.description}</p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-[11px] uppercase tracking-[0.15em] text-stone">
            {full ? "Waitlist only" : `${event.spots - event.spotsTaken} spots left`}
          </span>
          <span className="micro-label border-b border-jet pb-0.5 transition-colors group-hover:text-stone">
            {full ? "Join Waitlist" : "Reserve"}
          </span>
        </div>
      </div>
    </div>
  );
}
