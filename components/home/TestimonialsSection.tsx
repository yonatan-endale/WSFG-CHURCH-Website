import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from 'next/image';

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
      name: "Nick Geeza",
      role: "Pastor"
    },
    {
      text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
      name: "Nick Geeza", 
      role: "Pastor"
    },
    {
      text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
      name: "Nick Geeza",
      role: "Pastor"
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex items-center space-x-4 mb-16">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <span className="text-black font-medium">Testimonials</span>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white rounded-3xl p-8 space-y-8">
            <p className="text-lg text-black leading-relaxed">{testimonial.text}</p>
            <div className="flex items-center space-x-4">
              <Image 
                src="https://api.builder.io/api/v1/image/assets/TEMP/76a9114e1963ede3d87626e78b80ed60b93bb989?width=128" 
                alt={testimonial.name}
                width={128}
                height={128}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h4 className="font-medium text-black">{testimonial.name}</h4>
                <p className="text-sm text-black">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex-1 bg-black/10 rounded-full h-1 mr-16">
          <div className="bg-black rounded-full h-1 w-1/3"></div>
        </div>
        <div className="flex space-x-2">
          <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>
          <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}