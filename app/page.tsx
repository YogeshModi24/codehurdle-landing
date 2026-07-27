import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero";
import { FeaturesSection } from "@/components/sections/features";
import { MockInterviewSection } from "@/components/sections/mock-interview";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQSection } from "@/components/sections/faq";
import { CTASection } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-foreground flex flex-col selection:bg-amber selection:text-ink">
      <Header />
      <main id="main-content" className="flex-grow">
        {/* Hero: contains the lone h1 */}
        <HeroSection />
        {/* Features: h2 heading */}
        <FeaturesSection />
        {/* Mock Interview: h2 heading */}
        <MockInterviewSection />
        {/* Testimonials: h2 heading */}
        <TestimonialsSection />
        {/* FAQ: h2 heading + tabbed categories */}
        <FAQSection />
        {/* CTA: h2 heading + finalCtaStats */}
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
