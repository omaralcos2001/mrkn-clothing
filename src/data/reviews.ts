import type { Review } from "./types";

const REVIEW_POOL: Omit<Review, "id">[] = [
  { author: "Miguel R.", rating: 5, title: "My new race-day staple", body: "Wore this for the entire 21K at BGC and forgot I had it on. Zero chafing, dried fast even in the humidity. The quiet design is exactly what I wanted.", date: "2026-06-14", verified: true },
  { author: "Andrea L.", rating: 5, title: "Quality you can feel", body: "The fabric feels far more expensive than the price. Knowing part of it goes to shelters makes it an easy repeat purchase.", date: "2026-05-30", verified: true },
  { author: "Paolo S.", rating: 4, title: "Great fit, runs slightly relaxed", body: "Size down if you like a snug fit. Otherwise flawless — the stitching and finish are genuinely premium.", date: "2026-05-21", verified: true },
  { author: "Kat V.", rating: 5, title: "Bought one, came back for three", body: "Washed it a dozen times and it still looks brand new. The interior 'one step at a time' message gets me every run.", date: "2026-04-18", verified: true },
  { author: "Jason D.", rating: 5, title: "Perfect for PH weather", body: "Finally a local brand that designs for our heat. Breathes better than anything else in my rotation.", date: "2026-04-02", verified: true },
  { author: "Bianca T.", rating: 4, title: "Understated and elegant", body: "I wear it to runs and to coffee after. Minimal branding, beautiful drape. Wish there were more colorways.", date: "2026-03-27", verified: false },
  { author: "Carlo M.", rating: 5, title: "The mission sold me, the quality kept me", body: "Joined an MRKN adoption drive last month and left with a rescue pup and two tees. No regrets on either.", date: "2026-03-11", verified: true },
  { author: "Denise A.", rating: 5, title: "Softest technical fabric I own", body: "Recovery days feel like a reward now. Fits true to size and the length is perfect.", date: "2026-02-22", verified: true },
  { author: "Rafael G.", rating: 4, title: "Solid everyday trainer gear", body: "Held up through a full marathon block. Reflective details are subtle but effective at 4 AM.", date: "2026-02-08", verified: true },
  { author: "Sam O.", rating: 5, title: "More than apparel", body: "You can tell every detail was considered. It feels calm, if clothing can feel calm.", date: "2026-01-19", verified: true },
];

/** Deterministic set of reviews for a product slug. */
export function getReviewsForProduct(slug: string, count?: number): Review[] {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  const n = count ?? 3 + (hash % 4);
  return Array.from({ length: n }, (_, i) => {
    const r = REVIEW_POOL[(hash + i * 3) % REVIEW_POOL.length];
    return { ...r, id: `${slug}-review-${i}` };
  });
}
