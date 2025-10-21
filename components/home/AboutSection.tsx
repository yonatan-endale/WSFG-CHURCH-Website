import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-20 m-8 pt-16 min-h-screen mt-12">
      {/* Top row: About us tag and header */}
      <div className="flex flex-col lg:flex-row items-start gap-8 mb-12 pl-10 pb-15">
        <div className="flex items-center space-x-3 flex-shrink-0 lg:w-1/3">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">About us</span>
        </div>

        <h1 className="text-3xl lg:text-6xl font-semibold text-black leading-tight lg:w-2/3">
          We are a Community Built on Faith, Love, and Service
        </h1>
      </div>

      {/* Bottom row: Image and content */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-42 items-start">

        {/* Left: Image */}
        <div className="w-full lg:w-1/3 pl-10">
          <div className="relative w-full">
            <Image
              src="/home/bible.webp"
              alt="Open Bible"
              width={400}
              height={600}
              className="rounded-lg w-full h-[28rem] lg:h-[32rem] object-cover"
            />
          </div>
        </div>

        {/* Right: Description and buttons */}
        <div className="w-full lg:w-2/3 space-y-8 flex flex-col justify-end h-full min-h-[512px]">
          <p className="text-4xl text-gray-700 leading-relaxed">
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
    </section>
  );
}