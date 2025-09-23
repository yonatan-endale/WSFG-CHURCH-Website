import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-4 my-8 p-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="flex items-center space-x-4">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <span className="text-black font-medium">About us</span>
          </div>
          
          <h2 className="text-4xl font-medium text-black leading-tight">
            We are a Community Built on Faith, Love, and Service
          </h2>
          
          <p className="text-xl text-black leading-relaxed">
            For over decades, we have been a beacon of hope in our community, providing spiritual 
            guidance, support, and a place where families can grow together in faith. Our mission 
            is to share hope, love, and support with everyone who walks through our doors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-church-primary text-white hover:bg-church-secondary rounded-full px-8 py-4">
              Plan a Visit
            </Button>
            <Button variant="outline" className="bg-church-light text-black border-church-light hover:bg-gray-200 rounded-full px-8 py-4">
              Get in Touch
            </Button>
          </div>
        </div>
        
                <div className="md:w-1/2 relative">
          <Image
            src="https://api.builder.io/api/v1/image/assets/TEMP/8be83a35b7ad83ec1067dd4b2c42ba7c9c44b9c6?width=636"
            alt="Community members at MAAMKC"
            width={636}
            height={400}
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}