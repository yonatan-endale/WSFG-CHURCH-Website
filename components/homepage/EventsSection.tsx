import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function EventsSection() {
  const events = [
    { 
      title: "Community Picnic", 
      date: "July 20, 2025", 
      time: "12:00 PM - 4:00 PM",
      location: "City Park",
      description: "Join us for food, games, and fellowship at the city park. All families are welcome!",
      icon: "🧺",
      color: "from-green-500 to-emerald-600",
      category: "Community"
    },
    { 
      title: "Back-to-School Blessing", 
      date: "August 10, 2025", 
      time: "During Sunday Service",
      location: "Main Sanctuary",
      description: "Students and teachers will receive a special blessing during our Sunday service.",
      icon: "🎓",
      color: "from-blue-500 to-indigo-600",
      category: "Special Service"
    },
    { 
      title: "Youth Summer Camp", 
      date: "August 15-18, 2025", 
      time: "All Day",
      location: "Mountain Retreat Center",
      description: "An amazing 4-day retreat for youth ages 12-18 with activities, worship, and fellowship.",
      icon: "🏕️",
      color: "from-purple-500 to-violet-600",
      category: "Youth"
    },
    { 
      title: "Monthly Food Drive", 
      date: "Every 1st Saturday", 
      time: "9:00 AM - 2:00 PM",
      location: "Church Parking Lot",
      description: "Help us collect and distribute food to families in need in our community.",
      icon: "🍞",
      color: "from-orange-500 to-red-600",
      category: "Outreach"
    },
  ];

  return (
    <SectionWrapper className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <SectionHeader 
          title="Upcoming Events" 
          subtitle="Join us for these special moments in our community"
        />
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto">
          {events.map((event) => (
            <Card 
              key={event.title} 
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white/90 backdrop-blur-sm overflow-hidden"
            >
              <div className={`h-1 bg-gradient-to-r ${event.color}`}></div>
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${event.color} flex items-center justify-center text-white text-2xl shadow-lg flex-shrink-0`}>
                    {event.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${event.color} text-white`}>
                        {event.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl text-slate-800 group-hover:text-slate-900 transition-colors mb-2">
                      {event.title}
                    </CardTitle>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="text-sm">📅</span>
                    <span className="text-sm font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="text-sm">🕐</span>
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="text-sm">📍</span>
                    <span className="text-sm">{event.location}</span>
                  </div>
                </div>
                
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">
                  {event.description}
                </p>
                
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <button className={`text-sm font-medium bg-gradient-to-r ${event.color} bg-clip-text text-transparent hover:opacity-75 transition-opacity`}>
                    Learn More →
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Stay Connected</h3>
            <p className="text-slate-600 mb-6">
              Never miss an event! Subscribe to our newsletter for the latest updates on church activities and special services.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <span>📬</span>
                <span className="font-medium">Subscribe to Newsletter</span>
              </div>
              <div className="inline-flex items-center gap-2 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-full hover:bg-slate-50 transition-all duration-300 cursor-pointer">
                <span>📅</span>
                <span className="font-medium">View Full Calendar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
