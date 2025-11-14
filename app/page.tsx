import { HeroSection } from "@/components/landing/hero-section";
import { VideoDemoSection } from "@/components/landing/video-demo-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { CreatorsSection } from "@/components/landing/creators-section";
// import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { FAQSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { LandingNavContainer } from "@/components/LandingNavContainer";
import ConsistentContentSection from "@/components/landing/consistentcontentsection";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <LandingNavContainer />
      <HeroSection />
      <main className="px-9 md:px-1">
        <VideoDemoSection />
        <FeaturesSection />
        <CreatorsSection />
        {/* <TestimonialsSection /> */}
        <ConsistentContentSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
