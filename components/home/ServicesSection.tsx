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
    <section className="bg-white rounded-[2rem] mx-4 my-8 p-8 md:p-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <span className="text-black font-medium">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-black leading-tight max-w-2xl">
            Connect, grow, and serve with us throughout the week
          </h2>
        </div>
        
        {/* First row: wider first card, 2nd and 3rd squeezed, same row */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] md:auto-rows-[18rem] gap-4 max-w-7xl mx-auto mb-4">
          {services.slice(0, 3).map((service, index) => (
            <div
              key={index}
              className="rounded-xl group/service hover:shadow-xl transition duration-200 shadow-sm bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-800 flex flex-col p-6 h-full"
            >
              <span className="text-neutral-500 dark:text-neutral-400 text-sm font-medium">{service.number}</span>
              <div className="space-y-3 mt-auto group-hover/service:translate-x-1 transition duration-200">
                <h3 className="font-sans font-bold text-neutral-700 dark:text-neutral-200 text-lg">
                  {service.title}
                </h3>
                <p className="font-sans font-normal text-neutral-700/80 dark:text-neutral-300 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Remaining rows: keep standard 3-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[18rem] gap-4 max-w-7xl mx-auto">
          {services.slice(3).map((service, index) => (
            <div
              key={index}
              className="rounded-xl group/service hover:shadow-xl transition duration-200 shadow-sm bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-800 flex flex-col p-6 h-full"
            >
              <span className="text-neutral-500 dark:text-neutral-400 text-sm font-medium">{service.number}</span>
              <div className="space-y-3 mt-auto group-hover/service:translate-x-1 transition duration-200">
                <h3 className="font-sans font-bold text-neutral-700 dark:text-neutral-200 text-lg">
                  {service.title}
                </h3>
                <p className="font-sans font-normal text-neutral-700/80 dark:text-neutral-300 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}