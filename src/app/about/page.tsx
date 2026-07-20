import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/reveal";
import { NewsletterSection } from "@/components/layout/footer";
import {
  brandTimeline,
  coreValues,
  founderStory,
  manifesto,
  mission,
  purpose,
  teamMembers,
  vision,
} from "@/data/brand";
import { img } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About MRKN — Built to Move. Made to Care.",
  description:
    "The story of MRKN: a Filipino running apparel brand born from runs that doubled as therapy, built to support mental health and fund animal welfare.",
};

/* ---------------------------------- Hero --------------------------------- */

function AboutHero() {
  return (
    <section className="dark-section relative flex min-h-[80svh] items-end overflow-hidden bg-jet text-paper">
      <Image
        src={img("mrkn-about-hero", 1920, 1080)}
        alt="Runners moving together through an empty city street at dawn"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-jet via-jet/40 to-transparent" aria-hidden />
      <div className="container-mrkn relative pb-20 pt-40 sm:pb-28">
        <Reveal>
          <p className="micro-label mb-6 text-white/60">Our Story</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="heading-xl max-w-4xl">
            Built to Move.
            <br />
            Made to Care.
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/70">
            MRKN began as three friends running away from burnout — and toward something better. What
            started as therapy on quiet Diliman mornings became a Filipino apparel brand with one
            conviction: every step should give hope, to people and to animals alike.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ Founder Story ----------------------------- */

function FounderStory() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image
              src={img("mrkn-founder-story", 960, 1200)}
              alt="The MRKN founders after an early-morning community run"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="micro-label mb-4 text-stone">The Founder Story</p>
          <h2 className="heading-lg">It started with a run that felt like a rescue.</h2>
          <p className="mt-8 text-lg leading-relaxed text-graphite first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-medium first-letter:leading-[0.8] first-letter:text-jet sm:first-letter:text-7xl">
            {founderStory}
          </p>
          <p className="micro-label mt-10 text-stone">Manila, est. 2021</p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------- Purpose / Vision / Mission --------------------- */

const PVM = [
  { number: "01", title: "Purpose", text: purpose },
  { number: "02", title: "Vision", text: vision },
  { number: "03", title: "Mission", text: mission },
];

function PurposeVisionMission() {
  return (
    <section className="border-y border-jet/10">
      <div className="container-mrkn py-20 sm:py-28">
        <SectionHeading label="Why We Get Up Early" title="Purpose, vision, mission." />
        <div className="grid gap-px bg-jet/10 lg:grid-cols-3">
          {PVM.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.1} className="bg-paper">
              <div className="flex h-full flex-col p-8 sm:p-10 lg:p-12">
                <p className="text-5xl font-medium tracking-tight text-jet/15 sm:text-6xl">{item.number}</p>
                <h3 className="mt-8 text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-stone">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Core Values ------------------------------ */

function CoreValues() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <SectionHeading
        label="What We Stand On"
        title="Five values. Zero compromises."
        description="Everything we make, host, and fund is measured against these five commitments."
      />
      <div className="grid gap-px border border-jet/10 bg-jet/10 sm:grid-cols-2 lg:grid-cols-3">
        {coreValues.map((value, i) => (
          <Reveal key={value.title} delay={i * 0.06} className="bg-paper">
            <div className="flex h-full flex-col p-8 sm:p-10">
              <p className="micro-label text-stone">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{value.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-stone">{value.description}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={coreValues.length * 0.06} className="dark-section bg-jet">
          <div className="flex h-full min-h-[220px] flex-col justify-between p-8 text-paper sm:p-10">
            <p className="micro-label text-white/50">MRKN</p>
            <p className="heading-md">Move With Purpose.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Manifesto ------------------------------- */

function Manifesto() {
  const lines = manifesto.slice(0, -1);
  const closing = manifesto[manifesto.length - 1];
  return (
    <section className="dark-section bg-jet py-24 text-paper sm:py-36">
      <div className="container-mrkn">
        <Reveal>
          <p className="micro-label mb-14 text-white/50">The MRKN Manifesto</p>
        </Reveal>
        <div className="max-w-4xl space-y-6 sm:space-y-8">
          {lines.map((line, i) => (
            <Reveal key={line} delay={i * 0.12}>
              <p className="heading-md text-white/70">{line}</p>
            </Reveal>
          ))}
          <Reveal delay={lines.length * 0.12}>
            <p className="heading-lg pt-6 text-paper">{closing}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Timeline -------------------------------- */

function Timeline() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <SectionHeading
        label="Since 2021"
        title="The road so far."
        description="From three runners on the Academic Oval to a nationwide movement — one kilometer at a time."
      />
      <ol className="relative ml-2 border-l border-jet/15 sm:ml-4">
        {brandTimeline.map((item, i) => (
          <li key={`${item.year}-${item.title}`} className="relative pb-14 pl-10 last:pb-0 sm:pl-16">
            <span
              className="absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 bg-jet"
              aria-hidden
            />
            <Reveal delay={i * 0.04}>
              <p className="micro-label text-stone">{item.year}</p>
              <h3 className="mt-3 text-xl font-medium tracking-tight sm:text-2xl">{item.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------- Why We Exist ------------------------------ */

function WhyWeExist() {
  return (
    <section className="border-y border-jet/10 bg-paper py-20 sm:py-28">
      <div className="container-mrkn">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="micro-label mb-4 text-stone">Why We Exist</p>
            <h2 className="heading-lg">A philosophy of movement.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-base leading-relaxed text-graphite">
              We don&apos;t believe running is about personal records, race medals, or transformation
              montages. We believe it&apos;s about maintenance — the quiet, repeated act of showing up
              for yourself when nobody is watching. The fitness industry sells intensity. We&apos;re
              more interested in consistency: the walk-run intervals, the slow Sundays, the days you
              only manage two kilometers and count them anyway.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="my-12 border-l-2 border-jet py-2 pl-8 sm:pl-10">
              <p className="heading-md text-jet">
                &ldquo;Progress is measured one step at a time — in running, in healing, and in the
                slow work of making things better than we found them.&rdquo;
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base leading-relaxed text-graphite">
              That same logic shapes how we treat animals. Compassion, like fitness, is a practice
              built through small repeated actions — a donation folded into every purchase, a
              volunteer shift, an adoption drive on a Saturday morning. None of it feels heroic in the
              moment. Together, it changes everything for one animal, completely. That is why MRKN
              exists: to make moving with purpose the easiest habit you&apos;ll ever keep.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Advocacy Split Sections ------------------------- */

function MentalHealthAdvocacy() {
  return (
    <section className="container-mrkn pt-20 sm:pt-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image
              src={img("mrkn-about-mental-health", 960, 1200)}
              alt="A conversation circle after a Run and Talk session"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="micro-label mb-4 text-stone">Mental Health Advocacy</p>
          <h2 className="heading-lg">The conversation is the point.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            Every MRKN community run ends in a circle, not a podium. Our free Run &amp; Talk sessions
            pair easy kilometers with honest conversation about stress, burnout, and asking for help —
            facilitated with care, never with pressure. Our coaches are trained in psychological first
            aid, and the MRKN Studio in Poblacion hosts free breathwork and wellness sessions every
            week.
          </p>
          <div className="mt-10">
            <Button href="/community" variant="outline">Join a Session</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AnimalWelfareCommitment() {
  return (
    <section className="container-mrkn py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <p className="micro-label mb-4 text-stone">Animal Welfare Commitment</p>
          <h2 className="heading-lg">A promise stitched into every piece.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-stone">
            From day one, a fixed percentage of MRKN revenue — not profit — has gone to pet houses,
            shelters, and rescue organizations across the Philippines. It funds veterinary care,
            kennel repairs, spay-and-neuter clinics, and the adoption drives where more than 300
            animals have found their people. Every peso is published in our annual Impact Report.
          </p>
          <div className="mt-10">
            <Button href="/impact" variant="outline">See the Impact</Button>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
            <Image
              src={img("mrkn-about-animal-welfare", 960, 1200)}
              alt="A rescued aspin meeting adopters at an MRKN adoption drive"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- Team ---------------------------------- */

function Team() {
  return (
    <section className="border-t border-jet/10">
      <div className="container-mrkn py-20 sm:py-28">
        <SectionHeading
          label="The People"
          title="Meet the team."
          description="Runners, makers, rescuers, and one very patient psychologist."
        />
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.06}>
              <div className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-jet/5">
                  <Image
                    src={img(member.imageSeed, 600, 750)}
                    alt={`Portrait of ${member.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-6 text-lg font-medium tracking-tight">{member.name}</h3>
                <p className="micro-label mt-2 text-stone">{member.role}</p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FounderStory />
      <PurposeVisionMission />
      <CoreValues />
      <Manifesto />
      <Timeline />
      <WhyWeExist />
      <MentalHealthAdvocacy />
      <AnimalWelfareCommitment />
      <Team />
      <NewsletterSection />
    </>
  );
}
