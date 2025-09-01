"use client";
import { OpportunityCard } from "@/components/get-involved";
import { PageHero } from "@/components/ui/PageHero";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const opportunities = [
  {
    icon: "🤝",
    title: "Volunteer",
    description: "Serve in various ministries: hospitality, setup, tech, prayer, and more.",
    details: ["Greeter team", "Prayer support", "Sunday setup", "Tech & media"],
    category: "Service",
    commitment: "Weekly",
  },
  {
    icon: "🏠",
    title: "Small Groups",
    description: "Join a mid–week small group to build authentic relationships and grow spiritually.",
    details: ["Home-based groups", "Topical studies", "Discipleship circles"],
    category: "Community",
    commitment: "Weekly",
  },
  {
    icon: "🎶",
    title: "Music Team",
    description: "Use your musical gifts (vocals / instruments) to lead the church in worship.",
    details: ["Auditions quarterly", "Rehearsal mid–week", "Mentorship available"],
    category: "Worship",
    commitment: "Weekly",
  },
  {
    icon: "👧",
    title: "Children's Ministry",
    description: "Invest in the next generation through teaching, care, and creative activities.",
    details: ["Curriculum provided", "Background check required", "Flexible rotation"],
    category: "Family",
    commitment: "Bi‑Weekly",
  },
  {
    icon: "🎯",
    title: "Outreach Events",
    description: "Serve in community impact projects and seasonal events that bless our city.",
    details: ["Food distribution", "Holiday drives", "Neighborhood cleanup"],
    category: "Mission",
    commitment: "Monthly",
  },
  {
    icon: "🧑‍💻",
    title: "Media & Tech",
    description: "Support livestream, sound, lighting, photography, and digital presence.",
    details: ["Camera ops", "Social media", "Sound desk", "Slides & visuals"],
    category: "Creative",
    commitment: "Rotation",
  },
];

export default function GetInvolvedPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(opportunities.map((o) => o.category)))],
    []
  );

  const filtered = opportunities.filter((o) => {
    const matchCategory = category === "All" || o.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      o.title.toLowerCase().includes(q) ||
      o.description.toLowerCase().includes(q) ||
      (o.details?.some((d) => d.toLowerCase().includes(q)) ?? false);
    return matchCategory && matchQuery;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <PageHero
        title="Get Involved"
        subtitle="Serve, grow, and connect through meaningful opportunities in our church community."
        badge={{ text: "SERVE & CONNECT", icon: <span>🤝</span> }}
      >
        <a
          href="#opportunities"
          className="px-6 py-3 rounded-full bg-primary-foreground text-primary font-medium text-sm hover:bg-primary-foreground/90 transition-colors border border-primary/50"
        >
          Browse Opportunities
        </a>
        <a
          href="/contact"
          className="px-6 py-3 rounded-full bg-transparent text-primary-foreground border border-primary-foreground/40 hover:bg-primary-foreground hover:text-primary transition-colors font-medium text-sm"
        >
          Ask a Question
        </a>
      </PageHero>

      {/* Stats / Impact */}
      <section className="relative container mx-auto px-6 -mt-10 mb-10" aria-label="Impact stats">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: "Active Volunteers", value: "120+" },
            { label: "Monthly Projects", value: "15" },
            { label: "Small Groups", value: "24" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-card/80 backdrop-blur-sm p-6 border border-border/60 flex flex-col items-center text-center"
            >
              <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
              <div className="text-xs tracking-wide text-muted-foreground uppercase font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-7xl" id="opportunities">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between mb-10">
          <div className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium transition-all border backdrop-blur-sm",
                  category === c
                    ? "bg-primary text-primary-foreground border-primary shadow"
                    : "bg-background/60 hover:bg-background/80 border-border"
                )}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Search opportunities..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-72 rounded-full bg-background/70 backdrop-blur-sm border border-border px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
              aria-label="Search opportunities"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              ⌕
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground mb-4">No opportunities match your search.</p>
            <button
              className="px-6 py-3 rounded-full border border-border bg-background/70 hover:bg-background/90 text-sm"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20">
            {filtered.map((op) => (
              <OpportunityCard key={op.title} {...op} />
            ))}
          </div>
        )}
      </div>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 backdrop-blur-md p-10 md:p-14 shadow-xl">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-1/2 left-1/3 w-72 h-72 -translate-y-1/2 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute top-1/2 right-1/4 w-80 h-80 -translate-y-1/2 bg-secondary/20 rounded-full blur-3xl" />
            </div>
            <div className="relative text-center max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Ready to Take the Next Step?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We would love to help you find the perfect place to serve based on your gifts
                and passions. Reach out and we&apos;ll guide you into a life‑giving team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow hover:bg-primary/90 transition"
                >
                  Contact Us
                </a>
                <a
                  href="#opportunities"
                  className="px-8 py-4 rounded-full bg-transparent border border-primary text-primary font-medium hover:bg-primary/10 transition"
                >
                  View All Roles
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
