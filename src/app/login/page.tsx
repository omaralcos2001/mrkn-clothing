"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useStore } from "@/components/providers/store-provider";

export default function LoginPage() {
  const { toast } = useStore();
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("Signed in — this is a design preview");
  }

  return (
    <section className="container-mrkn flex justify-center py-24 sm:py-32" aria-label="Sign in">
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link href="/" className="inline-block text-xl font-semibold tracking-[0.35em]" aria-label="MRKN home">
            MRKN
          </Link>
          <h1 className="heading-md mt-10">Welcome back.</h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Sign in to track orders, manage your wishlist, and move with us.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12" aria-label="Sign in form">
          <div>
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" />
          </div>
          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <Label htmlFor="login-password">Password</Label>
              <Link
                href="/forgot-password"
                className="link-underline text-[11px] uppercase tracking-[0.15em] text-stone hover:text-jet"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Your password"
                autoComplete="current-password"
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
          <Button type="submit" size="lg" className="mt-8 w-full">
            Sign In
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
          New to MRKN?{" "}
          <Link href="/register" className="link-underline font-medium text-jet">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
