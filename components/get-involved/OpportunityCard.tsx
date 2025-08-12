import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OpportunityCard({ 
  icon, 
  title, 
  description, 
  details 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  details?: string[];
}) {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-primary/30">
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl transform translate-x-6 -translate-y-6"></div>
      
      <CardContent className="relative flex flex-col items-center text-center gap-4 p-8">
        <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center text-3xl backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
          {title}
        </CardTitle>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {/* Details List */}
        {details && details.length > 0 && (
          <div className="w-full mt-2">
            <ul className="space-y-1.5 text-left">
              {details.map((detail, index) => (
                <li key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="mt-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/30 group-hover:bg-primary/20 transition-colors">
          Learn More
        </div>
      </CardContent>
    </Card>
  );
}
