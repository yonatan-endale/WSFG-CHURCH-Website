"use client";
import { ServiceCard } from "@/components/services";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";

const services = [
  {
    title: "Sunday Worship",
    description:
      "Join us for uplifting worship, inspiring messages, and fellowship with our church family. Experience the joy of community worship.",
    icon: "⛪",
    color: "blue",
    time: "10:00 AM",
    location: "Main Sanctuary",
    category: "Worship",
    frequency: "Weekly",
  },
  {
    title: "Bible Study",
    description:
      "Dive deeper into scripture together in a welcoming environment. Discover God's word through discussion and reflection.",
    icon: "📖",
    color: "green",
    time: "Wednesdays 7:00 PM",
    location: "Fellowship Hall",
    category: "Discipleship",
    frequency: "Weekly",
  },
  {
    title: "Youth Group",
    description:
      "Fun, faith, and friendship for teens. Building strong relationships while growing in faith through activities and discussions.",
    icon: "👥",
    color: "purple",
    time: "Fridays 6:00 PM",
    location: "Youth Center",
    category: "Youth",
    frequency: "Weekly",
  },
  {
    title: "Community Outreach",
    description:
      "Monthly events to serve and connect with our neighbors. Making a positive impact in our local community through love and service.",
    icon: "🤝",
    color: "amber",
    time: "Monthly",
    location: "Various Locations",
    category: "Mission",
    frequency: "Monthly",
  },
  {
    title: "Prayer Service",
    description:
      "A time for quiet reflection, prayer, and spiritual renewal. Come as you are and find peace in God's presence.",
    icon: "🙏",
    color: "rose",
    time: "Sundays 6:00 PM",
    location: "Prayer Chapel",
    category: "Prayer",
    frequency: "Weekly",
  },
  {
    title: "Children's Ministry",
    description:
      "Engaging programs designed for children to learn about faith through games, stories, and creative activities.",
    icon: "🎈",
    color: "indigo",
    time: "Sundays 10:00 AM",
    location: "Children's Wing",
    category: "Children",
    frequency: "Weekly",
  },
];

interface ViewToggleProps {
  view: string;
  setView: (v: string) => void;
}

function ViewToggle({ view, setView }: ViewToggleProps) {
  const btn = (v: string, label: string) => (
    <button
      onClick={() => setView(v)}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-medium transition-all border",
        view === v
          ? "bg-primary text-primary-foreground border-primary shadow"
          : "bg-background/40 hover:bg-background/60 border-border"
      )}
      aria-pressed={view === v}
    >
      {label}
    </button>
  );
  return (
    <div className="flex gap-2 items-center" role="radiogroup" aria-label="View toggle">
      {btn("grid", "Grid")}
      {btn("list", "List")}
    </div>
  );
}

export default function ServicesPage() {
  const [category, setCategory] = useState<string>("All");
  const [view, setView] = useState<string>("grid");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(services.map((s) => s.category)))],
    []
  );

  const filtered = useMemo(
    () =>
      services.filter((s) => {
        const matchCategory = category === "All" || s.category === category;
        const q = query.trim().toLowerCase();
        const matchQuery =
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          (s.location?.toLowerCase().includes(q) ?? false);
        return matchCategory && matchQuery;
      }),
    [category, query]
  );

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10 overflow-hidden">
      <PageHero
        title="Explore Our Ministries & Services"
        subtitle="Find your place to worship, grow, and serve. Filter by category or search to discover opportunities tailored to your journey."
        badge={{ text: "MINISTRIES", icon: <span>⛪</span> }}
      />
      <div className="container mx-auto pt-10 pb-16 px-6">
        {/* Controls */}
        <div className="flex flex-col items-center gap-6 mb-14">
          <div className="w-full flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div className="flex flex-wrap gap-3">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all border backdrop-blur-sm",
                    category === c
                      ? "bg-primary text-primary-foreground border-primary shadow"
                      : "bg-background/40 hover:bg-background/60 border-border"
                  )}
                  aria-pressed={category === c}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex gap-4 items-center flex-wrap">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search services..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="peer w-64 md:w-72 rounded-xl bg-background/60 backdrop-blur-sm border border-border px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  ⌕
                </span>
              </div>
              <ViewToggle view={view} setView={setView} />
            </div>
          </div>
        </div>

        {/* Services */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg mb-4">No services match your search.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div
            className={cn(
              "gap-8",
              view === "grid"
                ? "grid md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col max-w-3xl mx-auto"
            )}
          >
            {filtered.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                color={service.color}
                time={service.time}
                location={service.location}
              />
            ))}
          </div>
        )}

        {/* Frequency legend */}
        <div className="mt-14 flex flex-wrap gap-6 items-center justify-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-primary/70" /> Weekly
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-primary/40" /> Monthly
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-background/60 backdrop-blur-sm p-10 md:p-14 shadow-xl">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-1/2 left-1/3 w-72 h-72 -translate-y-1/2 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute top-1/2 right-1/4 w-80 h-80 -translate-y-1/2 bg-primary/5 rounded-full blur-3xl" />
            </div>
            <div className="relative text-center max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Not Sure Where to Start?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We&apos;re here to guide you. Reach out and we&apos;ll help you connect with the
                right ministry for this season of your journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="px-8">
                  <a href="/contact">Contact Us</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="px-8">
                  <a href="/get-involved">Get Involved</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
