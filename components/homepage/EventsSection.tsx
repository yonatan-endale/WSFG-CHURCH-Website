import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function EventsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-8">Upcoming Events</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent>
              <CardTitle className="mb-2">Community Picnic</CardTitle>
              <p className="text-muted-foreground mb-1">July 20, 2025</p>
              <p>Join us for food, games, and fellowship at the city park. All are welcome!</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <CardTitle className="mb-2">Back-to-School Blessing</CardTitle>
              <p className="text-muted-foreground mb-1">August 10, 2025</p>
              <p>Students and teachers will receive a special blessing during our Sunday service.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
