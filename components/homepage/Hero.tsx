import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function Hero() {
  return (
    <section className="py-16 text-center">
      <Card className="max-w-2xl mx-auto">
        <CardContent>
          <CardTitle className="text-4xl font-bold mb-4">Welcome to Our Church</CardTitle>
          <p className="text-lg text-muted-foreground mb-6">
            Join us in worship, community, and service. Discover hope and belonging.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
