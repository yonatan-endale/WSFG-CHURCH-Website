import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function ServicesSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent>
              <CardTitle className="mb-2">Sunday Worship</CardTitle>
              <p className="text-muted-foreground">10:00 AM – Join us for uplifting worship and inspiring messages.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <CardTitle className="mb-2">Youth Group</CardTitle>
              <p className="text-muted-foreground">Fridays 6:00 PM – Fun, faith, and friendship for teens.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <CardTitle className="mb-2">Community Outreach</CardTitle>
              <p className="text-muted-foreground">Monthly events to serve and connect with our neighbors.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
