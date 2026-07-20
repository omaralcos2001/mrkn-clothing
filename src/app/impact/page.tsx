import type { Metadata } from "next";
import Image from "next/image";
import { Download, FileCheck, HeartHandshake, MessageCircle, ScrollText, Users, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/misc";
import { Counter, Reveal } from "@/components/ui/reveal";
import { NewsletterSection } from "@/components/layout/footer";
import { DonationChart } from "@/components/impact/donation-chart";
import { donationPartners, impactReports, impactTotals, rescueStories } from "@/data/impact";
import { formatPrice, img } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Impact Report — MRKN",
  description:
    "Every peso, published. See how MRKN purchases fund animal shelters, rescues, adoption drives, and mental health programs across the Philippines.",
};

/* ---------------------------------- Hero --------------------------------- */

const HERO_STATS = [
  { value: impactTotals.totalDonated, prefix: "₱", suffix: "", label: "Donated since 2021" },
  { value: impactTotals.animalsHelped, prefix: "", suffix: "", label: "Animals helped" },
  { value: impactTotals.adoptions, prefix: "", suffix: "+", label: "Adoptions facilitated" },
  { value: impactTotals.partners, prefix: "", suffix: "", label: "Partner organizations" },
];

function ImpactHero() {
  return (
    <section className="dark-section relative flex min-h-[80svh] items-end overflow-hidden bg-jet text-paper">
      <Image
        src={img("mrkn-impact-hero", 1920, 1080)}
        alt="A rescued dog resting beside a volunteer at a shelter"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-jet via-jet/50 to-transparent" aria-hidden />
      <div className="container-mrkn relative pb-16 pt-40 sm:pb-24">
        <Reveal>
          <p className="micro-label mb-6 text-white/60">The MRKN Impact Report</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="heading-xl max-w-3xl">Every Step Gives Hope.</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
            A fixed share of every peso you spend with MRKN goes to animal welfare and community
            wellness — counted, receipted, and published here every year.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/15 pt-10 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Donation Growth ---------------------------- */

function DonationGrowth() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <SectionHeading
        label="Donation Growth"
        title="From ₱180,000 to ₱4.1M a year."
        description="Total annual donations to animal welfare partners, 2021–2025. As the community grew, so did the giving."
      />
      <Reveal>
        <DonationChart reports={impactReports} />
      </Reveal>
    </section>
  );
}

/* ------------------------------- Annual Reports ---------------------------- */

function AnnualReports() {
  const reports = [...impactReports].reverse();
  return (
    <section className="border-y border-jet/10 bg-paper py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading
          label="Annual Reports"
          title="Year by year, peso by peso."
          description="Each year we publish exactly what came in, what went out, and what it made possible."
        />
        <div className="space-y-6">
          {reports.map((report, i) => (
            <Reveal key={report.year} delay={Math.min(i, 3) * 0.05}>
              <article className="border border-jet/10 p-8 transition-colors duration-300 hover:border-jet sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <p className="micro-label text-stone">Impact Report</p>
                    <h3 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">{report.year}</h3>
                  </div>
                  <Button variant="ghost" size="sm" href="#" aria-label={`Download the ${report.year} impact report PDF`}>
                    <Download className="h-3.5 w-3.5" aria-hidden />
                    Download PDF
                  </Button>
                </div>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-jet/10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone">Donated</dt>
                    <dd className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{formatPrice(report.totalDonated)}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone">Animals helped</dt>
                    <dd className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{report.animalsHelped.toLocaleString("en-PH")}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone">Shelters</dt>
                    <dd className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{report.sheltersSupported}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone">Community runs</dt>
                    <dd className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{report.communityRuns}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone">Volunteers</dt>
                    <dd className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{report.volunteers}</dd>
                  </div>
                </dl>
                <div className="mt-8 border-t border-jet/10 pt-8">
                  <p className="micro-label mb-4 text-stone">Highlights</p>
                  <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
                    {report.highlights.map((highlight) => (
                      <li key={highlight} className="border-l border-jet/20 pl-4 text-sm leading-relaxed text-graphite">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Organizations Supported ------------------------ */

function Partners() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <SectionHeading
        label="Organizations Supported"
        title="The hands doing the work."
        description="Five partners across Luzon and the Visayas. We fund; they rescue, rehabilitate, and rehome."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {donationPartners.map((partner, i) => (
          <Reveal key={partner.name} delay={Math.min(i, 4) * 0.06}>
            <article className="flex h-full flex-col border border-jet/10 transition-colors duration-300 hover:border-jet">
              <div className="relative aspect-[16/10] overflow-hidden bg-jet/5">
                <Image
                  src={img(partner.imageSeed, 800, 500)}
                  alt={`${partner.name} shelter facility`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <Badge variant="outline">{partner.focus}</Badge>
                <h3 className="mt-4 text-lg font-medium tracking-tight">{partner.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-stone">
                  {partner.location} · Partner since {partner.since}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-stone">{partner.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Rescue Stories ----------------------------- */

function RescueStories() {
  return (
    <section className="border-t border-jet/10 py-20 sm:py-28">
      <div className="container-mrkn">
        <SectionHeading
          label="Rescue Stories"
          title="The lives behind the numbers."
          description="Statistics are how we stay honest. These four are why we bother."
        />
        <div className="space-y-20 sm:space-y-28">
          {rescueStories.map((story, i) => (
            <div key={story.name} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
                  <Image
                    src={img(story.imageSeed, 960, 1200)}
                    alt={`${story.name}, a rescued animal supported by MRKN`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.15} className={i % 2 === 1 ? "lg:order-1" : undefined}>
                <p className="micro-label mb-4 text-stone">{String(i + 1).padStart(2, "0")} — {story.name}</p>
                <h3 className="heading-md">{story.title}</h3>
                <p className="mt-6 max-w-md text-base leading-relaxed text-stone">{story.story}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Mental Health Initiatives ---------------------- */

const MH_INITIATIVES = [
  {
    icon: MessageCircle,
    title: "Run & Talk Circles",
    description:
      "Easy 3K jogs followed by facilitated conversation circles on stress, burnout, and asking for help. Confidential, kind, and free — held monthly in three cities.",
  },
  {
    icon: HeartHandshake,
    title: "Coach First-Aid Training",
    description:
      "Every MRKN community coach completes psychological first-aid training designed by our mental health advisor, so the person setting your pace can also hold the hard conversations.",
  },
  {
    icon: Wind,
    title: "Free MRKN Studio Sessions",
    description:
      "Our Poblacion studio hosts free weekly breathwork, yoga, and recovery sessions. No memberships, no upsells — just a quiet room and a licensed practitioner.",
  },
];

function MentalHealthInitiatives() {
  return (
    <section className="dark-section bg-jet py-20 text-paper sm:py-28">
      <div className="container-mrkn">
        <SectionHeading
          dark
          label="Minds Matter"
          title="Mental health initiatives."
          description="Half of our mission has nothing to do with animals — and everything to do with the people running beside you."
        />
        <div className="grid gap-px bg-white/10 lg:grid-cols-3">
          {MH_INITIATIVES.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="bg-jet">
              <div className="flex h-full flex-col p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center border border-white/15">
                  <item.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-8 text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Transparency ------------------------------ */

const TRANSPARENCY = [
  {
    icon: Users,
    title: "Revenue, not profit",
    description:
      "We donate a fixed percentage of revenue — the number on the receipt, not what's left after expenses. Profit can be engineered. Revenue can't.",
  },
  {
    icon: ScrollText,
    title: "Published annually",
    description:
      "Every year, this page and a full PDF report list exactly what was donated, to whom, and what it funded — down to the peso.",
  },
  {
    icon: FileCheck,
    title: "Independently receipted",
    description:
      "Every transfer is acknowledged by the receiving organization with official receipts, reviewed by an independent accountant before publication.",
  },
];

function Transparency() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <SectionHeading
        label="How You Can Trust This"
        title="Transparency, by design."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {TRANSPARENCY.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <div className="flex h-full flex-col border border-jet/10 p-8 transition-colors duration-300 hover:border-jet sm:p-10">
              <item.icon className="h-6 w-6" aria-hidden />
              <h3 className="mt-8 text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-stone">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Impact Milestones ---------------------------- */

const MILESTONES = [
  { year: "2021", title: "First partnership", description: "MRKN signs its first partnership with PAWS Philippines and donates ₱180,000 in its launch year." },
  { year: "2022", title: "Kennels rebuilt", description: "Donations fund the full renovation of 12 kennels and the first adoption drive rehomes 9 dogs in a single day." },
  { year: "2023", title: "250 animals sterilized", description: "A sponsored spay-and-neuter program covers 250 animals as annual giving passes the ₱1M mark for the first time." },
  { year: "2024", title: "Emergency response", description: "MRKN funds typhoon rescue operations in Bicol and celebrates the 100th adoption facilitated at its drives." },
  { year: "2025", title: "₱4.1M in one year", description: "Partnerships reach five organizations across three regions, and total adoptions through MRKN drives pass 300." },
];

function ImpactMilestones() {
  return (
    <section className="border-t border-jet/10">
      <div className="container-mrkn py-20 sm:py-28">
        <SectionHeading
          label="Milestones"
          title="Five years of forward motion."
        />
        <ol className="relative ml-2 border-l border-jet/15 sm:ml-4">
          {MILESTONES.map((item, i) => (
            <li key={item.year} className="relative pb-14 pl-10 last:pb-0 sm:pl-16">
              <span className="absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 bg-jet" aria-hidden />
              <Reveal delay={i * 0.04}>
                <p className="micro-label text-stone">{item.year}</p>
                <h3 className="mt-3 text-xl font-medium tracking-tight sm:text-2xl">{item.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function ImpactPage() {
  return (
    <>
      <ImpactHero />
      <DonationGrowth />
      <AnnualReports />
      <Partners />
      <RescueStories />
      <MentalHealthInitiatives />
      <Transparency />
      <ImpactMilestones />
      <NewsletterSection />
    </>
  );
}
