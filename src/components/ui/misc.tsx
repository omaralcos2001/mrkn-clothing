import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Badge({ children, variant = "dark", className }: { children: React.ReactNode; variant?: "dark" | "light" | "outline"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em]",
        variant === "dark" && "bg-jet text-paper",
        variant === "light" && "bg-paper text-jet",
        variant === "outline" && "border border-jet/20 text-jet",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse bg-jet/5", className)} />;
}

export function RatingStars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("h-3 w-3", i < Math.round(rating) ? "fill-jet text-jet" : "fill-jet/15 text-jet/15")}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function Breadcrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-stone", className)}>
      <Link href="/" className="transition-colors hover:text-jet">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="h-3 w-3" aria-hidden />
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-jet">{item.label}</Link>
          ) : (
            <span className="text-jet">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function SectionHeading({ label, title, description, align = "left", dark = false, className }: {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 max-w-2xl lg:mb-16", align === "center" && "mx-auto text-center", className)}>
      {label && <p className={cn("micro-label mb-4", dark ? "text-white/50" : "text-stone")}>{label}</p>}
      <h2 className={cn("heading-lg", dark ? "text-paper" : "text-jet")}>{title}</h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed", dark ? "text-white/60" : "text-stone")}>{description}</p>
      )}
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      {icon && <div className="mb-6 text-stone">{icon}</div>}
      <h3 className="heading-md">{title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">{description}</p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
