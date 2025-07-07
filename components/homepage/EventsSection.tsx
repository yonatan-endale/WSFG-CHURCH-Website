import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function EventsSection() {
  const events = [
    { title: "Community Picnic", date: "July 20, 2025", description: "Join us for food, games, and fellowship at the city park. All are welcome!" },
    { title: "Back-to-School Blessing", date: "August 10, 2025", description: "Students and teachers will receive a special blessing during our Sunday service." },
  ];

  return (
    <SectionWrapper className="bg-muted/50">
      <SectionHeader title="Upcoming Events" />
      <div className="grid gap-6 md:grid-cols-2">
        {events.map((event) => (
          <Card key={event.title}>
            <CardContent>
              <CardTitle className="mb-2">{event.title}</CardTitle>
              <p className="text-muted-foreground mb-1">{event.date}</p>
              <p>{event.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
