import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function ServicesSection() {
  const services = [
    { title: "Sunday Worship", description: "10:00 AM – Uplifting worship and inspiring messages." },
    { title: "Bible Study", description: "Wednesdays 7:00 PM – Dive deeper into scripture together." },
    { title: "Youth Group", description: "Fridays 6:00 PM – Fun, faith, and friendship for teens." },
    { title: "Community Outreach", description: "Monthly events to serve and connect with our neighbors." },
  ];

  return (
    <SectionWrapper>
      <SectionHeader title="Our Services" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title}>
            <CardContent>
              <CardTitle className="mb-2">{service.title}</CardTitle>
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
