import { NewsletterSection } from "@/components/layout/footer";
import {
  AnimalWelfareSection,
  BestSellers,
  BlogPreview,
  CategoryGrid,
  CommunityPreview,
  FeaturedCollection,
  GalleryStrip,
  Hero,
  ImpactStats,
  MentalHealthSection,
  NewArrivals,
  Testimonials,
  WhyMrkn,
} from "@/components/home/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <CategoryGrid />
      <BestSellers />
      <WhyMrkn />
      <MentalHealthSection />
      <NewArrivals />
      <AnimalWelfareSection />
      <ImpactStats />
      <CommunityPreview />
      <BlogPreview />
      <Testimonials />
      <GalleryStrip />
      <NewsletterSection />
    </>
  );
}
