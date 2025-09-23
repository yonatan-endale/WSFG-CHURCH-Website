import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-white rounded-b-[2rem] pt-24 pb-16">
      <div className="max-w-4xl mx-auto text-center px-6 py-20">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-tight text-black mb-8" style={{ fontFamily: 'Satoshi, Inter, system-ui, sans-serif' }}>
          A Place to Encounter Christ<br />and Grow Together
        </h1>
        <p className="text-lg text-black max-w-2xl mx-auto mb-12">
          Whether you&apos;re new or a long-time member, our church is a place to belong, grow, and serve
          together. Join us for worship, service, and meaningful connections every week.
        </p>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-10 h-10 bg-church-primary rounded-full flex items-center justify-center">
            <ChevronDown className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </section>
  );
}