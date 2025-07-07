export default function BlogPage() {
  return (
    <main className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Church Blog</h1>
      <article className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Welcome to Our New Blog!</h2>
        <p className="text-muted-foreground mb-2">July 7, 2025</p>
        <p>
          This is a placeholder for your church blog. Share news, events, and inspiration with your community here.
        </p>
      </article>
      <article className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Upcoming Events</h2>
        <p className="text-muted-foreground mb-2">July 14, 2025</p>
        <p>
          Stay tuned for updates on our upcoming events and gatherings. We look forward to seeing you!
        </p>
      </article>
    </main>
  );
}
