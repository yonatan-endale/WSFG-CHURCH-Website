import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function MailCheckCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-200">
      <CardContent className="relative p-6 space-y-4">
        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20">
          ✉️
        </div>
        
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          Mail a Check
        </CardTitle>
        
        <p className="text-sm text-gray-600">
          Send your donation by mail.
        </p>
        
        <div className="text-xs text-gray-600 space-y-1">
          <div>Misrak Addis Ababa MK Church</div>
          <div>P.O. Box 12345</div>
          <div>Addis Ababa, Ethiopia</div>
        </div>
      </CardContent>
    </Card>
  );
}
