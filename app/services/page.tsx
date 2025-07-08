import { ServiceCard } from "@/components/services";

const services = [
  { 
    title: "Sunday Worship", 
    description: "Join us for uplifting worship, inspiring messages, and fellowship with our church family. Experience the joy of community worship.",
    icon: "⛪",
    color: "blue",
    time: "10:00 AM",
    location: "Main Sanctuary"
  },
  { 
    title: "Bible Study", 
    description: "Dive deeper into scripture together in a welcoming environment. Discover God's word through discussion and reflection.",
    icon: "📖",
    color: "green", 
    time: "Wednesdays 7:00 PM",
    location: "Fellowship Hall"
  },
  { 
    title: "Youth Group", 
    description: "Fun, faith, and friendship for teens. Building strong relationships while growing in faith through activities and discussions.",
    icon: "👥",
    color: "purple",
    time: "Fridays 6:00 PM", 
    location: "Youth Center"
  },
  { 
    title: "Community Outreach", 
    description: "Monthly events to serve and connect with our neighbors. Making a positive impact in our local community through love and service.",
    icon: "🤝",
    color: "amber",
    time: "Monthly",
    location: "Various Locations"
  },
  { 
    title: "Prayer Service", 
    description: "A time for quiet reflection, prayer, and spiritual renewal. Come as you are and find peace in God's presence.",
    icon: "🙏",
    color: "rose",
    time: "Sundays 6:00 PM",
    location: "Prayer Chapel"
  },
  { 
    title: "Children's Ministry", 
    description: "Engaging programs designed for children to learn about faith through games, stories, and creative activities.",
    icon: "🎈",
    color: "indigo",
    time: "Sundays 10:00 AM",
    location: "Children's Wing"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto py-16 px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the many ways we worship, learn, and serve together as a community of faith. 
            All are welcome to join us in these meaningful experiences.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard 
              key={service.title} 
              title={service.title} 
              description={service.description}
              icon={service.icon}
              color={service.color}
              time={service.time}
              location={service.location}
            />
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Have Questions?
            </h2>
            <p className="text-gray-600 mb-6">
              We&apos;d love to help you find the right service or ministry for you and your family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Contact Us
              </a>
              <a 
                href="/get-involved" 
                className="px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                Get Involved
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
