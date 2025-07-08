import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OnlineGivingCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-200">
      <CardContent className="relative p-6 space-y-4">
        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20">
          💳
        </div>
        
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          Online Giving
        </CardTitle>
        
        <p className="text-sm text-gray-600">
          Secure online donations with instant processing.
        </p>
        
        <a
          href="#"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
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
