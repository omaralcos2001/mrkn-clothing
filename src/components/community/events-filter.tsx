"use client";

import { useMemo, useState } from "react";
import { CalendarX } from "lucide-react";
import { EventCard } from "@/components/shared/cards";
import { EmptyState } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/reveal";
import { eventTypes } from "@/data/events";
import type { CommunityEvent } from "@/data/types";
import { cn } from "@/lib/utils";

const FILTERS = ["All", ...eventTypes] as const;
type Filter = (typeof FILTERS)[number];

export function EventsFilter({ events }: { events: CommunityEvent[] }) {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? events : events.filter((e) => e.type === active)),
    [active, events]
  );

  return (
    <div>
      <div
        className="no-scrollbar -mx-5 mb-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
        role="tablist"
        aria-label="Filter events by type"
      >
        {FILTERS.map((filter) => (
          <button
            key={filter}
            role="tab"
            aria-selected={active === filter}
            onClick={() => setActive(filter)}
            className={cn(
              "shrink-0 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ease-luxe",
              active === filter
                ? "border-jet bg-jet text-paper"
                : "border-jet/15 text-stone hover:border-jet hover:text-jet"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CalendarX className="h-8 w-8" aria-hidden />}
          title="No events in this category"
          description="Check back soon — new runs, drives, and sessions are added every month."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event, i) => (
            <Reveal key={event.id} delay={Math.min(i, 5) * 0.06}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
