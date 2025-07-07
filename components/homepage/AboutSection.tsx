import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <SectionWrapper className="bg-muted/50">
      <SectionHeader title="About Our Church" />
      <p className="text-center text-lg text-muted-foreground">
        We are a welcoming community dedicated to faith, service, and fellowship.
        Our mission is to share hope, love, and support with everyone who walks
        through our doors.
      </p>
    </SectionWrapper>
  );
}
