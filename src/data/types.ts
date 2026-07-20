export interface Category {
  slug: string;
  name: string;
  description: string;
  imageSeed: string;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  imageSeed: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string; // category slug
  collection: string; // collection slug
  price: number;
  compareAtPrice?: number;
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  description: string;
  features: string[];
  imageSeeds: string[]; // use with img() from @/lib/utils
  stock: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readingTime: number;
  imageSeed: string;
  featured?: boolean;
  content: string[]; // paragraphs
}

export interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

export interface CommunityEvent {
  id: string;
  slug: string;
  title: string;
  type: "Community Run" | "Volunteer" | "Adoption Drive" | "Wellness";
  date: string;
  time: string;
  location: string;
  city: string;
  description: string;
  spots: number;
  spotsTaken: number;
  imageSeed: string;
}

export interface ImpactReport {
  year: number;
  totalDonated: number;
  animalsHelped: number;
  sheltersSupported: number;
  communityRuns: number;
  volunteers: number;
  highlights: string[];
}

export interface DonationPartner {
  name: string;
  focus: string;
  location: string;
  since: number;
  description: string;
  imageSeed: string;
}

export interface RescueStory {
  name: string;
  title: string;
  story: string;
  imageSeed: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageSeed: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  detail: string;
}

export interface Order {
  id: string;
  date: string;
  status: "Delivered" | "In Transit" | "Processing";
  items: { name: string; slug: string; size: string; color: string; qty: number; price: number; imageSeed: string }[];
  total: number;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  province: string;
  postal: string;
  phone: string;
  isDefault: boolean;
}
