import {
  AboutSection,
  ContactSection,
  FAQSection,
  Hero,
  PrayerRequestSection,
  SermonsSection,
  ServicesSection,
  StatsSection,
  TestimonialsSection
} from "@/components/home";

export default function Home() {
  return (
    <div className="min-h-screen bg-background space-y-4">
      <Hero />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <SermonsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <PrayerRequestSection />
    </div>
  );
}
