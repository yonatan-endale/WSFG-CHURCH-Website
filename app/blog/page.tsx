import { PageHero } from "@/components/ui/PageHero";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <PageHero
        title="Church Blog"
        subtitle="News, stories, and inspiration from our church family."
        badge={{ text: "LATEST UPDATES", icon: <span>📰</span> }}
      />
      <div className="container mx-auto py-16 px-6 max-w-4xl space-y-12">
        <article className="bg-card border rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-2">Welcome to Our New Blog!</h2>
            <p className="text-muted-foreground mb-4 text-sm">July 7, 2025</p>
          <p className="leading-relaxed text-foreground/90">
            This is a placeholder for your church blog. Share news, events, and inspiration with your community here.
          </p>
        </article>
        <article className="bg-card border rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-2">Upcoming Events</h2>
          <p className="text-muted-foreground mb-4 text-sm">July 14, 2025</p>
          <p className="leading-relaxed text-foreground/90">
            Stay tuned for updates on our upcoming events and gatherings. We look forward to seeing you!
          </p>
        </article>
      </div>
    </main>
  );
}
