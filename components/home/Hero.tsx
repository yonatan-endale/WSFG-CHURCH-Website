
export default function Hero() {
  return (
    <section
      className="relative rounded-b-[2rem] pt-24 pb-16 min-h-[600px] flex items-end"
      style={{
        backgroundImage: "url('/home/cross.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-4xl px-16 py-20 text-left">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-tight text-white mb-8" style={{ fontFamily: 'Satoshi, Inter, system-ui, sans-serif' }}>
          A Place to<br /> Encounter Christ<br />and Grow Together
        </h1>
        <p className="text-lg text-white max-w-2xl mb-12">
          Whether you&apos;re new or a long-time member, our church is a place to belong, grow, and serve
          together. Join us for worship, service, and meaningful connections every week.
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
            Get Involved
          </button>
          <button className="px-6 py-3 border-2 border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors">
            Plan a Visit
          </button>
        </div>
      </div>
    </section>
  );
}