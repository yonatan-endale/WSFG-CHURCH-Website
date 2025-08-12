import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OnlineGivingCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/5 to-primary/15 backdrop-blur-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-primary/20 shadow-lg ring-1 ring-primary/10">
      <CardContent className="relative p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center text-3xl backdrop-blur-sm border border-primary/20 shadow-inner">
            💳
          </div>
          <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse"></div>
        </div>
        
        <div className="space-y-3">
          <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
            Online Giving
          </CardTitle>
          
          <p className="text-muted-foreground leading-relaxed">
            Secure online donations with instant processing and automated receipts.
          </p>
        </div>
        
        <a
          href="#"
          className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 hover:shadow-lg transition-all duration-200 text-sm font-semibold group/btn"
        >
          <span>Donate Online</span>
          <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </CardContent>
    </Card>
  );
}
