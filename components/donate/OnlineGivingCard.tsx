import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OnlineGivingCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-primary/30">
      <CardContent className="relative p-6 space-y-4">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20">
          💳
        </div>
        
        <CardTitle className="text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
          Online Giving
        </CardTitle>
        
        <p className="text-sm text-muted-foreground">
          Secure online donations with instant processing.
        </p>
        
        <a
          href="#"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-colors text-sm font-medium"
        >
          <span>Donate Online</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </CardContent>
    </Card>
  );
}
