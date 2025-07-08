import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OpportunityCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-200">
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-xl transform translate-x-6 -translate-y-6"></div>
      
      <CardContent className="relative flex flex-col items-center text-center gap-4 p-8">
        <div className="w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center text-3xl backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          {title}
        </CardTitle>
        
        <p className="text-sm text-gray-600 leading-relaxed">
          {description}
        </p>
        
        <div className="mt-2 px-4 py-2 bg-blue-600/10 text-blue-700 rounded-full text-xs font-medium border border-blue-200/50">
          Get Involved
        </div>
      </CardContent>
    </Card>
  );
}
