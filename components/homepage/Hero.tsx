import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row justify-center items-center bg-gradient-to-b from-slate-50 to-slate-100 overflow-hidden">
      {/* Main content */}
      <div className="text-center md:text-left z-10 px-6 max-w-2xl mx-auto md:mx-0 md:ml-16">
        <h1 className="text-6xl md:text-7xl font-bold mb-8 text-slate-800 leading-tight">
          Welcome to Our Church
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-slate-600 font-light leading-relaxed">
          Join us in worship, community, and service. Discover hope and belonging.
        </p>
        <div className="flex justify-center md:justify-start gap-6">
          <Button asChild size="lg" className="text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
            <a href="/services">Explore Services</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
            <a href="/contact">Get in Touch</a>
          </Button>
        </div>
      </div>
      
      {/* 3D Cross positioned on the right */}
      <div className="w-1/2">
        <div className="relative">
          <Image
            src="/cross.png"
            alt="Cross"
            width={350}
            height={450}
            className="filter drop-shadow-2xl mx-auto"
            style={{
              filter: 'drop-shadow(0 25px 25px rgba(0, 0, 0, 0.3)) drop-shadow(0 45px 65px rgba(0, 0, 0, 0.15))',
            }}
          />
        </div>
      </div>
    </div>
  );
}
