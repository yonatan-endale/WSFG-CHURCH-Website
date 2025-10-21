import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-20 my-8 p-16 min-h-screen">
      <div className="">
        {/* Top-left title */}
        <div className="flex items-center space-x-3 mb-8 pl-10">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">About us</span>
        </div>

        {/* Content row using flex instead of grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="w-full lg:w-1/3 self-start mt-10 pl-10">
            <div className="bg-teal-800 rounded-2xl p-8 shadow-2xl h-full flex items-center">
              <div className="relative w-full">
                <Image
                  src="/bible-open.jpg"
                  alt="Open Bible"
                  width={400}
                  height={600}
                  className="rounded-lg w-full h-[28rem] lg:h-[32rem] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Text content (centered vertically, leaning left) */}
          <div className="w-full lg:w-2/3 space-y-8">
            <h2 className="text-6xl font-semibold text-black leading-tight">
              We are a Community Built on Faith, Love, and Service
            </h2>
            
            <p className="text-xl text-gray-700 leading-relaxed">
              For over decades, we have been a beacon of hope in our community, providing spiritual 
              guidance, support, and a place where families can grow together in faith. Our mission 
              is to share hope, love, and support with everyone who walks through our doors.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-slate-800 text-white hover:bg-slate-700 rounded-full px-10 py-5 text-lg font-medium">
                Plan a Visit
              </Button>
              <Button variant="outline" className="bg-gray-200 text-slate-800 border-gray-300 hover:bg-gray-300 rounded-full px-10 py-5 text-lg font-medium">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}