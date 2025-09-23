export default function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "Sunday Worship",
      description: "Join us for uplifting worship and inspiring messages that will strengthen your faith journey."
    },
    {
      number: "02", 
      title: "Youth Fellowship",
      description: "Fun, faith, and friendship for teens in a safe space to explore their beliefs."
    },
    {
      number: "03",
      title: "Children Ministry", 
      description: "Fun, faith, and friendship for teens in a safe space to explore their beliefs."
    },
    {
      number: "04",
      title: "Bible Study",
      description: "Dive deeper into scripture together in a welcoming environment of learning and growth."
    },
    {
      number: "05",
      title: "Marriage Counseling",
      description: "Dive deeper into scripture together in a welcoming environment of learning and growth."
    },
    {
      number: "06",
      title: "Community Outreach",
      description: "Monthly events to serve and connect with our neighbors, spreading love through action."
    },
  ];

  return (
    <section className="bg-white rounded-[2rem] mx-4 my-8 p-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <span className="text-black font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl font-medium text-black leading-tight max-w-2xl">
            Connect, grow, and serve with us throughout the week
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-church-lighter rounded-2xl p-6 space-y-4">
              <span className="text-black/50 text-lg">{service.number}</span>
              <div className="space-y-3">
                <h3 className="text-lg font-medium text-black">{service.title}</h3>
                <p className="text-sm text-black leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}