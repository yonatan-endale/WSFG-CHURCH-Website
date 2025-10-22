export default function StatsSection() {
  const stats = [
    { number: "500+", title: "Members", description: "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here" },
    { number: "25+", title: "Years Serving", description: "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem" },
    { number: "50+", title: "Programs", description: "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here" },
    { number: "∞", title: "Love Shared", description: "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here" },
  ];

  return (
    <section className="px-15 py-16">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <span className="text-black font-medium">Our Church in Numbers</span>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl px-8 py-12 shadow-sm flex flex-col min-h-[24rem] md:min-h-[30rem]"
          >
            <h3 className="text-5xl md:text-7xl font-semibold text-black">{stat.number}</h3>
            <div className="mt-auto pt-4">
              <h4 className="text-xl font-semibold text-black">{stat.title}</h4>
              <p className="text-lg text-black leading-relaxed mt-2">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}