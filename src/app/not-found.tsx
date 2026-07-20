import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section
      className="dark-section relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-jet text-paper"
      aria-label="Page not found"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[42vw] font-medium leading-none tracking-tight text-white/[0.06] sm:text-[28vw] lg:text-[20vw]"
      >
        404
      </span>
      <div className="container-mrkn relative py-24 text-center">
        <p className="micro-label mb-6 text-white/50">Error 404</p>
        <h1 className="heading-xl mx-auto">This page took a rest day.</h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/60">
          The route you&rsquo;re looking for doesn&rsquo;t exist — it may have moved,
          or it never left the starting line. Let&rsquo;s get you back on course.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/" variant="inverted" size="lg">
            Back Home
          </Button>
          <Button href="/shop" variant="outline-light" size="lg">
            Continue Shopping
          </Button>
        </div>
      </div>
    </section>
  );
}
