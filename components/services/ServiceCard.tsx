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
  const colorClasses = {
    blue: "from-blue-500/10 to-blue-600/20 border-blue-200 hover:shadow-blue-500/20",
    purple: "from-purple-500/10 to-purple-600/20 border-purple-200 hover:shadow-purple-500/20",
    green: "from-green-500/10 to-green-600/20 border-green-200 hover:shadow-green-500/20",
    amber: "from-amber-500/10 to-amber-600/20 border-amber-200 hover:shadow-amber-500/20",
    rose: "from-rose-500/10 to-rose-600/20 border-rose-200 hover:shadow-rose-500/20",
    indigo: "from-indigo-500/10 to-indigo-600/20 border-indigo-200 hover:shadow-indigo-500/20"
  };

  const iconColorClasses = {
    blue: "text-blue-600",
    purple: "text-purple-600", 
    green: "text-green-600",
    amber: "text-amber-600",
    rose: "text-rose-600",
    indigo: "text-indigo-600"
  };

  return (
    <Card className={`group relative overflow-hidden bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2`}>
      {/* Background decorative element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl transform translate-x-8 -translate-y-8"></div>
      
      <CardContent className="relative p-6 space-y-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center ${iconColorClasses[color as keyof typeof iconColorClasses]} text-2xl font-semibold backdrop-blur-sm border border-white/20`}>
          {icon}
        </div>
        
        {/* Title */}
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          {title}
        </CardTitle>
        
        {/* Description */}
        <p className="text-gray-600 leading-relaxed line-clamp-3">
          {description}
        </p>
        
        {/* Time and Location */}
        {(time || location) && (
          <div className="flex flex-col gap-2 pt-2 border-t border-white/20">
            {time && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-lg">🕐</span>
                <span className="font-medium">{time}</span>
              </div>
            )}
            {location && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-lg">📍</span>
                <span className="font-medium">{location}</span>
              </div>
            )}
          </div>
        )}
        
        {/* Hover indicator */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-sm font-medium text-gray-700">
          <span>Learn more</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}
