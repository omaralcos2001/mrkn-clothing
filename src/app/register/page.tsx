"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useStore } from "@/components/providers/store-provider";

export default function RegisterPage() {
  const { toast } = useStore();
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("Account created — this is a design preview");
  }

  return (
    <section className="container-mrkn flex justify-center py-24 sm:py-32" aria-label="Create an account">
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link href="/" className="inline-block text-xl font-semibold tracking-[0.35em]" aria-label="MRKN home">
            MRKN
          </Link>
          <h1 className="heading-md mt-10">Join the movement.</h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            One account for orders, wishlists, community runs, and impact updates.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12" aria-label="Registration form">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="register-first-name">First Name</Label>
              <Input id="register-first-name" name="firstName" required placeholder="Juan" autoComplete="given-name" />
            </div>
            <div>
              <Label htmlFor="register-last-name">Last Name</Label>
              <Input id="register-last-name" name="lastName" required placeholder="dela Cruz" autoComplete="family-name" />
            </div>
          </div>
          <div className="mt-6">
            <Label htmlFor="register-email">Email</Label>
            <Input id="register-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
          </div>
          <div className="mt-6">
            <Label htmlFor="register-password">Password</Label>
            <div className="relative">
              <Input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center text-stone transition-colors hover:text-jet"
              >
                {showPassword ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
              </button>
            </div>
          </div>
          <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-stone">
            <input
              type="checkbox"
              name="newsletter"
              defaultChecked
              className="mt-0.5 h-4 w-4 shrink-0 accent-jet"
            />
            <span>
              Send me community run invites, new drops, and impact updates. No noise, just purpose.
            </span>
          </label>
          <Button type="submit" size="lg" className="mt-8 w-full">
            Create Account
          </Button>
        </form>

        <div className="mt-8 flex items-center gap-4" aria-hidden>
          <span className="h-px flex-1 bg-jet/10" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-stone">or</span>
          <span className="h-px flex-1 bg-jet/10" />
        </div>

        <Button
          type="button"
          variant="outline"
          size="lg"
          className="mt-8 w-full"
          onClick={() => toast("Social sign-in is disabled in this preview")}
        >
          Continue with Google
        </Button>

        <p className="mt-10 text-center text-sm text-stone">
          Already have an account?{" "}
          <Link href="/login" className="link-underline font-medium text-jet">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
