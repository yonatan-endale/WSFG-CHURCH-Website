import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useState } from "react";

interface OpportunityProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  details?: string[];
  category?: string;
  commitment?: string; // e.g. Weekly, Monthly, Flexible
}

export function OpportunityCard({
  icon,
  title,
  description,
  details,
  category,
  commitment,
}: OpportunityProps) {
  const [open, setOpen] = useState(false);
  return (
    <Card
      className="group relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-secondary/20 backdrop-blur-sm border border-border/60 hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
    >
      {/* Glow ring */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute -inset-24 bg-[radial-gradient(circle_at_center,theme(colors.primary/25),transparent_60%)]" />
      </div>
      <CardContent className="relative flex flex-col text-center gap-4 p-8">
        <div className="mx-auto w-16 h-16 rounded-xl bg-primary/15 flex items-center justify-center text-3xl border border-primary/30 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="flex flex-col gap-2">
          <CardTitle className="text-lg font-bold text-foreground tracking-tight">
            {title}
          </CardTitle>
          <div className="flex flex-wrap gap-2 justify-center">
            {category && (
              <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-medium tracking-wide border border-primary/30">
                {category}
              </span>
            )}
            {commitment && (
              <span className="px-2.5 py-1 rounded-full bg-secondary/30 text-foreground text-[10px] font-medium tracking-wide border border-border/60">
                {commitment}
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all">
          {description}
        </p>
        {details && details.length > 0 && (
          <div
            className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
              open ? "max-h-40" : "max-h-0"
            }`}
            aria-hidden={!open}
          >
            <ul className="mt-2 space-y-1.5 text-left">
              {details.map((detail, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {details && details.length > 0 && (
          <button
            onClick={() => setOpen((o) => !o)}
            className="mt-2 inline-flex items-center gap-1.5 mx-auto px-4 py-2 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-expanded={open}
            aria-controls={`details-${title}`}
          >
            {open ? (
              <>
                Hide Details
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              </>
            ) : (
              <>
                Learn More
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </>
            )}
          </button>
        )}
      </CardContent>
    </Card>
  );
}
