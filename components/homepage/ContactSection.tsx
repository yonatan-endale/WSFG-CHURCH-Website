import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <SectionWrapper className="bg-primary/5">
      <SectionHeader title="Contact Us" subtitle="Have questions or want to connect?" />
      <p className="text-center text-lg text-muted-foreground mb-6">
        Reach out and we’ll get back to you soon.
      </p>
      <div className="text-center">
        <Button asChild size="lg">
          <a href="#" className="font-medium">Send a Message</a>
        </Button>
      </div>
    </SectionWrapper>
  );
}
