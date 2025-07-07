import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WelcomeSection() {
  return (
    <SectionWrapper className="bg-primary/5">
      <SectionHeader title="Welcome!" subtitle="We’re so glad you’re here." />
      <p className="text-center text-lg text-muted-foreground">
        Whether you’re new or a long-time member, our church is a place to belong,
        grow, and serve together. Join us for worship, community, and meaningful
        connections every week.
      </p>
    </SectionWrapper>
  );
}
