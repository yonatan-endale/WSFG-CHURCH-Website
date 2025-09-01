"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import LightRays from "@/components/effects/LightRays";

export function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row justify-center items-center overflow-hidden">
      {/* Light rays effect layer */}
      <div className="absolute inset-0 -z-0 opacity-70">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="mix-blend-screen"
        />
      </div>
      {/* Subtle decorative background elements (non-corner) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -z-10 top-1/4 right-1/3 w-64 h-64 bg-primary/8 rounded-full blur-2xl" />
      </div>
      {/* Main content */}
      <div className="text-center md:text-left z-10 px-6 max-w-2xl mx-auto md:mx-0 md:ml-16">
        <h1 className="text-6xl md:text-7xl font-bold mb-8 text-foreground leading-tight">
          Welcome to Our Church
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-muted-foreground font-light leading-relaxed">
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
      <div className="w-1/2 relative z-10">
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
