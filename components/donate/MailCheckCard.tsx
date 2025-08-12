import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function MailCheckCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/5 to-primary/15 backdrop-blur-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-primary/20 shadow-lg ring-1 ring-primary/10">
      <CardContent className="relative p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center text-3xl backdrop-blur-sm border border-primary/20 shadow-inner">
            ✉️
          </div>
          <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
        </div>
        
        <div className="space-y-3">
          <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
            Mail a Check
          </CardTitle>
          
          <p className="text-muted-foreground leading-relaxed">
            Send your donation by mail with a personal check or money order.
          </p>
        </div>
        
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
          <div className="text-sm space-y-1">
            <div className="font-semibold text-foreground">Mail to:</div>
            <div className="text-muted-foreground">Misrak Addis Ababa MK Church</div>
            <div className="text-muted-foreground">P.O. Box 12345</div>
            <div className="text-muted-foreground">Addis Ababa, Ethiopia</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
