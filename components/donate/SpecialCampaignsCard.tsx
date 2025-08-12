import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function SpecialCampaignsCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-primary/30">
      <CardContent className="relative p-6 space-y-4">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20">
          🎯
        </div>
        
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
          Special Campaigns
        </CardTitle>
        
        <p className="text-sm text-muted-foreground">
          Support specific projects and initiatives.
        </p>
        
        <div className="text-xs text-muted-foreground space-y-1">
          <div>• Building Fund</div>
          <div>• Youth Center</div>
          <div>• Community Kitchen</div>
        </div>
      </CardContent>
    </Card>
  );
}
