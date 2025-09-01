import { OpportunityCard } from "@/components/get-involved";
import { PageHero } from "@/components/ui/PageHero";

const opportunities = [
  { icon: "🤝", title: "Volunteer", description: "Serve in various ministries and make a difference." },
  { icon: "🏠", title: "Small Groups", description: "Join a small group for fellowship and growth." },
  { icon: "🎶", title: "Music Team", description: "Share your musical gifts in worship services." },
  { icon: "👧", title: "Children's Ministry", description: "Help teach and care for our youngest members." },
];

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <PageHero
        title="Get Involved"
        subtitle="Serve, grow, and connect through meaningful opportunities in our church community."
        badge={{ text: "SERVE & CONNECT", icon: <span>🤝</span> }}
      />
      <div className="container mx-auto py-16 px-6 max-w-6xl">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((op) => (
            <OpportunityCard key={op.title} icon={op.icon} title={op.title} description={op.description} />
          ))}
        </div>
      </div>
    </main>
  );
}
