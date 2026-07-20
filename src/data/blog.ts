import type { BlogArticle } from "./types";

const LOREM: string[] = [
  "There's a particular kind of quiet that arrives around the fourth kilometer. The first three are negotiation — with your legs, your schedule, the voice suggesting you could have stayed in bed. Then something settles. The breath finds its rhythm, the street empties of urgency, and for a stretch of minutes the noise in your head gets replaced by footsteps.",
  "We started MRKN because that quiet saved us, repeatedly, during years when very little else could. This isn't a metaphor we use lightly. Running didn't fix everything, but it created a space where everything could be looked at honestly — one kilometer at a time.",
  "The science backs up what runners have always known intuitively. Regular aerobic exercise measurably reduces symptoms of anxiety and depression, improves sleep quality, and builds a quiet form of self-trust: evidence, collected daily, that you can do hard things.",
  "But this piece isn't really about pace or physiology. It's about permission — permission to move slowly, to walk when needed, to treat movement as care rather than punishment. The fitness industry sells transformation. We're more interested in maintenance: the unglamorous, repeated act of showing up for yourself.",
  "The same logic extends to how we treat animals. Compassion, like fitness, is a practice. It's built through small repeated actions — a donation, a volunteer shift, a foster weekend, a decision to adopt rather than shop. None of these actions feel heroic in the moment. Together, they change everything for one animal, completely.",
  "At our last adoption drive in Quezon City, fourteen dogs found homes. Fourteen. Each one arrived at the shelter with a story nobody would choose, and each one left with a person who chose them anyway. If you've never watched that moment happen, we recommend it. It recalibrates what you think a Saturday is for.",
  "So here's the invitation, whatever brought you to this page: move a little today. Not for a personal record, not for a photo — just to remember that you can. And if you have room in your week, your budget, or your home for an animal who needs it, the door is open.",
  "Progress is measured one step at a time. That's not a tagline to us. It's the entire operating philosophy — for running, for mental health, for building a company, and for the slow, stubborn work of making things better than we found them.",
];

interface Seed {
  title: string;
  category: string;
  excerpt: string;
  author: string;
  authorRole: string;
  date: string;
  readingTime: number;
  featured?: boolean;
}

const SEEDS: Seed[] = [
  { title: "Why We Run: Movement as Mental Health Practice", category: "Mental Health", excerpt: "Running won't fix everything. But it creates a space where everything can be looked at honestly — one kilometer at a time.", author: "Marco Reyes", authorRole: "Co-Founder", date: "2026-07-12", readingTime: 7, featured: true },
  { title: "The Beginner's Guide to Running in Manila Heat", category: "Running", excerpt: "Humidity is not your enemy — bad timing is. A practical guide to building a running habit in tropical weather.", author: "Coach Liza Fernandez", authorRole: "Community Coach", date: "2026-07-05", readingTime: 9 },
  { title: "Fourteen Dogs, One Saturday: Inside Our Biggest Adoption Drive", category: "Animal Welfare", excerpt: "What actually happens at an adoption drive, and why it recalibrates what you think a weekend is for.", author: "Jana Cruz", authorRole: "Impact Lead", date: "2026-06-28", readingTime: 6 },
  { title: "One Step at a Time: The Story Behind Our Interior Label", category: "Brand", excerpt: "Every MRKN piece carries a hidden message. Here's why we put it where only the wearer can see it.", author: "Marco Reyes", authorRole: "Co-Founder", date: "2026-06-20", readingTime: 4 },
  { title: "How to Talk to a Friend Who's Struggling", category: "Mental Health", excerpt: "You don't need perfect words. You need presence, patience, and a willingness to sit in the uncomfortable silence.", author: "Dr. Amara Santos", authorRole: "Mental Health Advisor", date: "2026-06-14", readingTime: 8 },
  { title: "Recovery Days Are Training Days", category: "Running", excerpt: "The workout only counts if you recover from it. Rethinking rest as the most productive part of your week.", author: "Coach Liza Fernandez", authorRole: "Community Coach", date: "2026-06-07", readingTime: 5 },
  { title: "Meet Biskwit: From Highway Rescue to Marathon Mascot", category: "Animal Welfare", excerpt: "The aspin who survived EDSA traffic and became the unofficial face of every MRKN community run.", author: "Jana Cruz", authorRole: "Impact Lead", date: "2026-05-30", readingTime: 5 },
  { title: "What 'Affordable Premium' Actually Means", category: "Brand", excerpt: "How we price our apparel, why we refuse certain margins, and where every peso goes.", author: "Isabel Tan", authorRole: "Co-Founder", date: "2026-05-22", readingTime: 6 },
  { title: "Running Through Grief", category: "Mental Health", excerpt: "A personal essay on loss, long runs, and the strange mercy of forward motion.", author: "Guest Contributor", authorRole: "Community Member", date: "2026-05-15", readingTime: 10 },
  { title: "Your First 5K: An Eight-Week Plan That Respects Your Life", category: "Running", excerpt: "No 5 AM guilt trips. A realistic training plan for people with jobs, families, and finite willpower.", author: "Coach Liza Fernandez", authorRole: "Community Coach", date: "2026-05-08", readingTime: 8 },
  { title: "Why We Donate Revenue, Not Profit", category: "Brand", excerpt: "Profit is easy to hide. Revenue isn't. The accounting decision that keeps our mission honest.", author: "Isabel Tan", authorRole: "Co-Founder", date: "2026-04-30", readingTime: 5 },
  { title: "The Shelter Volunteer's Starter Guide", category: "Animal Welfare", excerpt: "What to expect on your first shift, what to bring, and why you'll come back.", author: "Jana Cruz", authorRole: "Impact Lead", date: "2026-04-22", readingTime: 6 },
  { title: "Anxiety, Explained by a Runner", category: "Mental Health", excerpt: "What a panic attack taught me about pacing, breath, and the difference between discomfort and danger.", author: "Marco Reyes", authorRole: "Co-Founder", date: "2026-04-14", readingTime: 7 },
  { title: "Strength Training for Runners Who Hate Gyms", category: "Running", excerpt: "Twenty minutes, zero equipment, twice a week. The minimum effective dose for injury-proofing your body.", author: "Coach Liza Fernandez", authorRole: "Community Coach", date: "2026-04-06", readingTime: 6 },
  { title: "Should You Adopt or Foster? An Honest Comparison", category: "Animal Welfare", excerpt: "Both save lives. One is a marriage, the other a meaningful fling. Here's how to choose responsibly.", author: "Jana Cruz", authorRole: "Impact Lead", date: "2026-03-28", readingTime: 7 },
  { title: "The Quiet Design Philosophy of MRKN", category: "Brand", excerpt: "Why our logo is small, our palette is monochrome, and our clothes don't shout.", author: "Isabel Tan", authorRole: "Co-Founder", date: "2026-03-20", readingTime: 5 },
  { title: "Sleep: The Performance Enhancer Nobody Brags About", category: "Mental Health", excerpt: "Before you buy another gadget, fix the eight hours that fix everything else.", author: "Dr. Amara Santos", authorRole: "Mental Health Advisor", date: "2026-03-12", readingTime: 6 },
  { title: "How Community Runs Became Group Therapy", category: "Community", excerpt: "Nobody planned for the post-run circles to become the main event. Then they did.", author: "Marco Reyes", authorRole: "Co-Founder", date: "2026-03-04", readingTime: 6 },
  { title: "A Complete Guide to Our Fabric Choices", category: "Brand", excerpt: "Every material in our line, why we chose it, and what we're changing next year.", author: "Isabel Tan", authorRole: "Co-Founder", date: "2026-02-24", readingTime: 8 },
  { title: "Running at Night: Safety, Visibility, and Peace of Mind", category: "Running", excerpt: "For the runners whose only free hour is after dark. Practical safety without paranoia.", author: "Coach Liza Fernandez", authorRole: "Community Coach", date: "2026-02-16", readingTime: 5 },
];

export const blogArticles: BlogArticle[] = SEEDS.map((s, i) => ({
  ...s,
  slug: s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  imageSeed: `mrkn-blog-${i + 1}`,
  content: LOREM,
}));

export const blogCategories = Array.from(new Set(blogArticles.map((a) => a.category)));

export function getArticle(slug: string) {
  return blogArticles.find((a) => a.slug === slug);
}
