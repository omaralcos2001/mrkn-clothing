"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/data/faqs";
import { img } from "@/lib/utils";

const TOPICS = ["Order Support", "Partnerships", "Press", "Community", "Other"];

const SOCIALS = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
];

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: "Email",
    lines: ["hello@mrkn.ph"],
    note: "We reply within 48 hours.",
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+63 2 8555 0123"],
    note: "Monday to Friday, 9AM–6PM PHT.",
  },
  {
    icon: MapPin,
    label: "Studio",
    lines: ["MRKN Studio, 5486 Matilde St,", "Poblacion, Makati"],
    note: "Visits by appointment only.",
  },
  {
    icon: Clock,
    label: "Hours",
    lines: ["Mon–Fri: 9AM–6PM", "Sat: 10AM–4PM"],
    note: "Closed on Sundays and holidays.",
  },
];

function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="border border-jet/10 p-8 sm:p-10 lg:p-12">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
            role="status"
          >
            <span className="flex h-14 w-14 items-center justify-center border border-jet">
              <Check className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="heading-md mt-8">Message sent.</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
              We reply within 48 hours. In the meantime, our FAQ below covers
              the most common questions.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="link-underline mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-jet"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            aria-label="Contact form"
          >
            <p className="micro-label mb-8 text-stone">Send a Message</p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" name="name" required placeholder="Juan dela Cruz" autoComplete="name" />
              </div>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
              </div>
            </div>
            <div className="mt-6">
              <Label htmlFor="contact-topic">Topic</Label>
              <div className="relative">
                <Select id="contact-topic" name="topic" defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </Select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone" aria-hidden>
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="mt-6">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea id="contact-message" name="message" required placeholder="How can we help?" />
            </div>
            <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
              Send Message
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactPage() {
  const previewFaqs = faqs.slice(0, 4);

  return (
    <>
      <PageHeader
        label="Support"
        title="Get in touch."
        description="Questions about an order, a partnership idea, or just want to say hi — we read every message that comes through."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="container-mrkn py-16 sm:py-24" aria-label="Contact information and form">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* Left: contact info */}
          <Reveal>
            <div>
              <p className="micro-label mb-8 text-stone">Contact Details</p>
              <dl className="space-y-10">
                {CONTACT_DETAILS.map(({ icon: Icon, label, lines, note }) => (
                  <div key={label} className="flex gap-5">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-jet/15" aria-hidden>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="micro-label text-stone">{label}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-jet">
                        {lines.map((line) => (
                          <span key={line} className="block">{line}</span>
                        ))}
                        <span className="mt-1 block text-stone">{note}</span>
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-14 border-t border-jet/10 pt-10">
                <p className="micro-label mb-6 text-stone">Follow the Movement</p>
                <div className="flex gap-3">
                  {SOCIALS.map(({ icon: Icon, label }) => (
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
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="container-mrkn pb-16 sm:pb-24" aria-label="Studio location map">
        <Reveal>
          <div className="relative aspect-[16/10] overflow-hidden bg-jet/5 sm:aspect-[16/7]">
            <Image
              src={img("mrkn-map", 1600, 700)}
              alt=""
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <MapPin className="h-6 w-6 text-jet" aria-hidden />
              <p className="micro-label mt-4 text-jet">MRKN Studio — Poblacion, Makati</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ preview */}
      <section className="border-t border-jet/10" aria-label="Frequently asked questions preview">
        <div className="container-mrkn py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="micro-label mb-4 text-stone">Quick Answers</p>
              <h2 className="heading-lg">Before you write in.</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <Accordion items={previewFaqs.map((f) => ({ question: f.question, answer: f.answer }))} />
            </Reveal>
            <Reveal delay={0.15} className="mt-10 text-center">
              <Button href="/faq" variant="outline">View all FAQs</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
