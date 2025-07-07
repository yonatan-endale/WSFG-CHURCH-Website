import { Hero, CallToAction, AboutSection, ServicesSection, ContactSection, WelcomeSection, EventsSection, ParallaxCardSection } from "@/components/homepage";

export default function Home() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      <ParallaxCardSection />
      <CallToAction />
      <ContactSection />
    </>
  );
}
