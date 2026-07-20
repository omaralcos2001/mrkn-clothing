import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/misc";
import { Counter, Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/layout/page-header";
import { NewsletterSection } from "@/components/layout/footer";
import { EventsFilter } from "@/components/community/events-filter";
import { communityEvents } from "@/data/events";
import { testimonials } from "@/data/brand";
import type { CommunityEvent } from "@/data/types";
import { img } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Community — MRKN",
  description:
    "Free community runs, volunteer days, adoption drives, and wellness sessions across the Philippines. Nobody runs alone here.",
};

/* -------------------------------- Stats Strip ------------------------------ */

const STATS = [
  { value: 12000, suffix: "+", label: "Community members" },
  { value: 6, suffix: "", label: "Cities and counting" },
  { value: 52, suffix: "", label: "Free events per year" },
];

function StatsStrip() {
  return (
    <section className="border-b border-jet/10" aria-label="Community statistics">
      <div className="container-mrkn grid grid-cols-1 gap-y-10 py-14 sm:grid-cols-3 sm:py-20">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-stone">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Event Calendar ----------------------------- */

function groupByMonth(events: CommunityEvent[]) {
  const groups = new Map<string, CommunityEvent[]>();
  for (const event of events) {
    const label = new Date(event.date).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const existing = groups.get(label);
    if (existing) existing.push(event);
    else groups.set(label, [event]);
  }
  return Array.from(groups.entries());
}

function EventCalendar() {
  const months = groupByMonth(communityEvents);
  return (
    <section className="border-y border-jet/10 bg-paper py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading
          label="The Calendar"
          title="Plan your next start line."
          description="Every event is free. Reserve a spot, bring a friend, and show up as you are."
        />
        <div className="space-y-14">
          {months.map(([month, events]) => (
            <Reveal key={month}>
              <p className="micro-label mb-4 text-stone">{month}</p>
              <ul className="border-t border-jet/10">
                {events.map((event) => (
                  <li key={event.id} className="border-b border-jet/10">
                    <div className="group grid grid-cols-[3rem_1fr] items-center gap-x-5 py-5 transition-colors duration-300 hover:bg-jet/[0.03] sm:grid-cols-[4rem_1fr_auto] sm:gap-x-8 sm:px-4">
                      <p className="text-3xl font-medium tracking-tight sm:text-4xl">
                        {new Date(event.date).getDate().toString().padStart(2, "0")}
                      </p>
                      <div>
                        <h3 className="text-base font-medium tracking-tight transition-colors group-hover:text-graphite sm:text-lg">
                          {event.title}
                        </h3>
                        <p className="mt-1 text-xs text-stone">
                          {event.time} · {event.location}, {event.city}
                        </p>
                        <div className="mt-3 sm:hidden">
                          <Badge variant="outline">{event.type}</Badge>
                        </div>
                      </div>
                      <div className="hidden sm:block">
                        <Badge variant="outline">{event.type}</Badge>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Gallery --------------------------------- */

function CommunityGallery() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading
          label="The Movement, In Motion"
          title="Sundays look like this."
          align="center"
        />
      </div>
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden bg-jet/5">
            <Image
              src={img(`mrkn-community-g${i + 1}`, 640, 640)}
              alt={`MRKN community gathering photo ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.05]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Testimonials ------------------------------ */

function CommunityTestimonials() {
  return (
    <section className="border-t border-jet/10 py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading label="From the Pack" title="What members say." />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.author} delay={i * 0.08}>
              <figure className="flex h-full flex-col justify-between border border-jet/10 p-8 transition-colors duration-300 hover:border-jet sm:p-10">
                <blockquote className="text-lg leading-relaxed tracking-tight">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="mt-1 text-xs text-stone">{t.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Join CTA -------------------------------- */

function JoinCta() {
  return (
    <section className="dark-section relative overflow-hidden bg-jet py-24 text-paper sm:py-36">
      <Image
        src={img("mrkn-community-cta", 1920, 900)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
        aria-hidden
      />
      <div className="container-mrkn relative text-center">
        <Reveal>
          <p className="micro-label mb-6 text-white/50">Join the Movement</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-xl mx-auto max-w-3xl">Nobody runs alone here.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white/60">
            All paces, all faces, zero fees. Tell us where you are and we&apos;ll point you to your
            nearest start line.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10">
            <Button href="/contact" variant="inverted" size="lg">Get in Touch</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        label="Community"
        title="Community"
        description="Free weekly runs, volunteer days, adoption drives, and wellness sessions — the beating heart of MRKN. We start together, we finish together."
        breadcrumbs={[{ label: "Community" }]}
      />
      <StatsStrip />
      <section className="container-mrkn py-20 sm:py-28">
        <SectionHeading
          label="Upcoming Events"
          title="Pick your next Sunday."
          description="Filter by what moves you — kilometers, kindness, or a bit of both."
        />
        <EventsFilter events={communityEvents} />
      </section>
      <EventCalendar />
      <CommunityGallery />
      <CommunityTestimonials />
      <JoinCta />
      <NewsletterSection />
    </>
  );
}
