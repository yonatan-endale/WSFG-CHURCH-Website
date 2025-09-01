import { Card, CardContent, CardTitle } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: string;
  color?: string;
  time?: string;
  location?: string;
}

export function ServiceCard({ 
  title, 
  description, 
  icon = "⛪", 
  color = "blue",
  time,
  location 
}: ServiceCardProps) {
  // Keep prop structure for compatibility, but standardize look to theme tokens
  const colorClasses = {
    blue: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20",
    purple: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20",
    green: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20",
    amber: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20",
    rose: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20",
    indigo: "from-primary/10 to-primary/20 border-primary/30 hover:shadow-primary/20"
  } as const;

  const iconColorClasses = {
    blue: "text-primary",
    purple: "text-primary", 
    green: "text-primary",
    amber: "text-primary",
    rose: "text-primary",
    indigo: "text-primary"
  } as const;

  return (
  <Card className={`group relative overflow-hidden bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2`}>
      {/* Background decorative elements (non-corner) */}
      <div className="absolute top-1/3 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-xl" />
      
      <CardContent className="relative p-6 space-y-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center ${iconColorClasses[color as keyof typeof iconColorClasses]} text-2xl font-semibold backdrop-blur-sm border border-primary/20`}>
          {icon}
        </div>
        
        {/* Title */}
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
          {title}
        </CardTitle>
        
        {/* Description */}
        <p className="text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>
        
        {/* Time and Location */}
        {(time || location) && (
          <div className="flex flex-col gap-2 pt-2 border-t border-border">
            {time && (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-lg">🕐</span>
                <span className="font-medium">{time}</span>
              </div>
            )}
            {location && (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-lg">📍</span>
                <span className="font-medium">{location}</span>
              </div>
            )}
          </div>
        )}
        
        {/* Hover indicator */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span>Learn more</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
