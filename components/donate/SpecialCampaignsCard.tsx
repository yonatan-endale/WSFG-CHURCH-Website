import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function SpecialCampaignsCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/5 to-primary/15 backdrop-blur-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-primary/20 shadow-lg ring-1 ring-primary/10">
      <CardContent className="relative p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center text-3xl backdrop-blur-sm border border-primary/20 shadow-inner">
            🎯
          </div>
          <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
        </div>
        
        <div className="space-y-3">
          <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
            Special Campaigns
          </CardTitle>
          
          <p className="text-muted-foreground leading-relaxed">
            Support specific projects and community initiatives.
          </p>
        </div>
        
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="text-sm font-medium text-foreground">Building Fund</div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="text-sm font-medium text-foreground">Youth Center</div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="text-sm font-medium text-foreground">Community Kitchen</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
