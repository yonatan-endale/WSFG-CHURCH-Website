import { Hero, CallToAction, AboutSection, ServicesSection, ContactSection, WelcomeSection, EventsSection, ParallaxCardSection } from "@/components/homepage";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-background via-primary/5 to-primary/10 min-h-screen">
      <Hero />
      <WelcomeSection />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      <ParallaxCardSection />
      <CallToAction />
      <ContactSection />
    </div>
  );
}
