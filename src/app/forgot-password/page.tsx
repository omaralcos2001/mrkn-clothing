"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="container-mrkn flex justify-center py-24 sm:py-32" aria-label="Reset your password">
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link href="/" className="inline-block text-xl font-semibold tracking-[0.35em]" aria-label="MRKN home">
            MRKN
          </Link>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 text-center"
              role="status"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center border border-jet">
                <MailCheck className="h-6 w-6" aria-hidden />
              </span>
              <h1 className="heading-md mt-8">Check your inbox.</h1>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                If an account exists for{" "}
                <span className="font-medium text-jet">{email || "that address"}</span>, we&rsquo;ve
                sent a link to reset your password. It expires in 30 minutes.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="link-underline mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-jet"
              >
                Use a different email
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-10"
            >
              <div className="text-center">
                <h1 className="heading-md">Forgot your password?</h1>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  Enter the email on your account and we&rsquo;ll send you a reset link.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="mt-12" aria-label="Password reset form">
                <div>
                  <Label htmlFor="forgot-email">Email</Label>
                  <Input
                    id="forgot-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </div>
                <Button type="submit" size="lg" className="mt-8 w-full">
                  Send Reset Link
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-10 text-center text-sm text-stone">
          Remembered it?{" "}
          <Link href="/login" className="link-underline font-medium text-jet">
            Back to sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
