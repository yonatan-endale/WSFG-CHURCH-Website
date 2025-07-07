import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <SectionWrapper className="text-center py-20">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-8">
        <div className="md:w-1/2">
          <h1 className="text-6xl font-extrabold mb-6">Welcome to Our Church</h1>
          <p className="text-xl mb-8">
            Join us in worship, community, and service. Discover hope and belonging.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Button asChild size="lg" className="">
              <a href="#services">Explore Services</a>
            </Button>
            <Button asChild size="lg" className="">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
        <div className="md:w-1/2">
          <Image
            src="/cross.png"
            alt="Church community gathering"
            width={500}
            height={500}
            className="drop-shadow-2xl"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
