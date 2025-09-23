import {
  AboutSection,
  ContactSection,
  FAQSection,
  Footer,
  Hero,
  PrayerRequestSection,
  SermonsSection,
  ServicesSection,
  StatsSection,
  TestimonialsSection
} from "@/components/home";

export default function Home() {
  return (
    <div className="min-h-screen bg-church-light">
      <Hero />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <SermonsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <PrayerRequestSection />
      <Footer />
    </div>
  );
}
