import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function InPersonGivingCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-200">
      <CardContent className="relative p-6 space-y-4">
        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20">
          ⛪
        </div>
        
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          In-Person Giving
        </CardTitle>
        
        <p className="text-sm text-gray-600">
          Donate during services or at our office.
        </p>
        
        <div className="text-xs text-gray-600 space-y-1">
          <div>Sunday: 10:00 AM</div>
          <div>Wednesday: 7:00 PM</div>
          <div>Office: Mon-Fri 9AM-5PM</div>
        </div>
      </CardContent>
    </Card>
  );
}
