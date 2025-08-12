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
  color: "from-primary to-primary"
    },
    { 
      title: "Bible Study", 
      description: "Dive deeper into scripture together in a welcoming environment of learning and growth.",
      time: "Wednesdays 7:00 PM",
      icon: "📖",
  color: "from-primary to-primary"
    },
    { 
      title: "Youth Group", 
      description: "Fun, faith, and friendship for teens in a safe space to explore their beliefs.",
      time: "Fridays 6:00 PM",
      icon: "🎯",
  color: "from-primary to-primary"
    },
    { 
      title: "Community Outreach", 
      description: "Monthly events to serve and connect with our neighbors, spreading love through action.",
      time: "Monthly",
      icon: "🤝",
  color: "from-primary to-primary"
    },
  ];

  return (
  <SectionWrapper className="bg-gradient-to-b from-background to-background relative overflow-hidden">
      {/* Background decorations */}
  <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
      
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
      <div className={`w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl shadow-lg`}>
                    {service.icon}
                  </div>
                  <div>
        <CardTitle className="text-lg text-foreground group-hover:text-foreground transition-colors">
                      {service.title}
                    </CardTitle>
        <div className={`text-sm font-medium text-primary`}>
                      {service.time}
                    </div>
                  </div>
                </div>
        <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
      <p className="text-lg text-muted-foreground mb-6">
            New to our church? We&apos;d love to meet you and help you get connected.
          </p>
      <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
            <span>📅</span>
            <span className="font-medium">Plan Your Visit</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
