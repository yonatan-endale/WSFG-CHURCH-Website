import { OpportunityCard } from "@/components/get-involved";

const opportunities = [
  { icon: "🤝", title: "Volunteer", description: "Serve in various ministries and make a difference." },
  { icon: "🏠", title: "Small Groups", description: "Join a small group for fellowship and growth." },
  { icon: "🎶", title: "Music Team", description: "Share your musical gifts in worship services." },
  { icon: "👧", title: "Children's Ministry", description: "Help teach and care for our youngest members." },
];

export default function GetInvolvedPage() {
  return (
    <main className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Get Involved</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {opportunities.map((op) => (
          <OpportunityCard key={op.title} icon={op.icon} title={op.title} description={op.description} />
        ))}
      </div>
    </main>
  );
}
