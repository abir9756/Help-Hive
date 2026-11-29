import HeroSection from "@/components/banner";
import FeaturesSection from "@/components/Feature";
import GallerySection from "@/components/gallerySection";
import NewsletterSection from "@/components/newSletterSection";
import UpcomingEventsPreview from "@/components/upcoming-events-preview";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <UpcomingEventsPreview />
      <GallerySection/>
      <NewsletterSection/>
    </div>
  );
}
