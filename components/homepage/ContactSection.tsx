import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="mb-6 text-muted-foreground">Have questions or want to connect? Reach out and we’ll get back to you soon.</p>
        <Button asChild size="lg">
          <a href="#" className="font-medium">Send a Message</a>
        </Button>
      </div>
    </section>
  );
}
