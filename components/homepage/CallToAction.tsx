import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="py-12 text-center">
      <h2 className="text-2xl font-semibold mb-4">Plan Your Visit</h2>
      <p className="mb-6 text-muted-foreground">We can’t wait to meet you! Join us this Sunday or connect online.</p>
      <Button asChild size="lg">
        <a href="#" className="font-medium">Get Directions</a>
      </Button>
    </section>
  );
}
