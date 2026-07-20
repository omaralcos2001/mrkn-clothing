"use client";

import { motion } from "framer-motion";
import type { ImpactReport } from "@/data/types";
import { formatPrice } from "@/lib/utils";

/** Minimal animated bar chart of donations per year. Pure CSS/divs — no chart libraries. */
export function DonationChart({ reports }: { reports: ImpactReport[] }) {
  const max = Math.max(...reports.map((r) => r.totalDonated));

  return (
    <div
      role="img"
      aria-label={`Bar chart of annual donations: ${reports
        .map((r) => `${r.year}, ${formatPrice(r.totalDonated)}`)
        .join("; ")}`}
    >
      <div className="grid h-72 grid-cols-5 items-end gap-3 border-b border-jet/15 sm:h-96 sm:gap-8">
        {reports.map((report, i) => {
          const pct = (report.totalDonated / max) * 100;
          return (
            <div key={report.year} className="flex h-full flex-col items-center justify-end">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                className="mb-3 text-[11px] font-medium tracking-tight text-jet sm:text-sm"
              >
                {formatPrice(report.totalDonated)}
              </motion.p>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${pct}%` }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[72px] bg-jet"
                aria-hidden
              />
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-5 gap-3 pt-4 sm:gap-8" aria-hidden>
        {reports.map((report) => (
          <p key={report.year} className="text-center text-xs uppercase tracking-[0.2em] text-stone">
            {report.year}
          </p>
        ))}
      </div>
    </div>
  );
}
