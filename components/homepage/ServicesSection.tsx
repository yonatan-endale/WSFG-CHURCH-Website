import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function ServicesSection() {
  const services = [
    { 
      title: "Sunday Worship", 
      description: "Join us for uplifting worship and inspiring messages that will strengthen your faith journey.",
      time: "10:00 AM",
      icon: "⛪",
      color: "from-blue-500 to-indigo-600"
    },
    { 
      title: "Bible Study", 
      description: "Dive deeper into scripture together in a welcoming environment of learning and growth.",
      time: "Wednesdays 7:00 PM",
      icon: "📖",
      color: "from-green-500 to-emerald-600"
    },
    { 
      title: "Youth Group", 
      description: "Fun, faith, and friendship for teens in a safe space to explore their beliefs.",
      time: "Fridays 6:00 PM",
      icon: "🎯",
      color: "from-purple-500 to-violet-600"
    },
    { 
      title: "Community Outreach", 
      description: "Monthly events to serve and connect with our neighbors, spreading love through action.",
      time: "Monthly",
      icon: "🤝",
      color: "from-orange-500 to-red-600"
    },
  ];

  return (
    <SectionWrapper className="bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-100/20 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <SectionHeader 
          title="Our Services" 
          subtitle="Connect, grow, and serve with us throughout the week"
        />
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                    {service.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg text-slate-800 group-hover:text-slate-900 transition-colors">
                      {service.title}
                    </CardTitle>
                    <div className={`text-sm font-medium bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                      {service.time}
                    </div>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-slate-600 mb-6">
            New to our church? We&apos;d love to meet you and help you get connected.
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
            <span>📅</span>
            <span className="font-medium">Plan Your Visit</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
