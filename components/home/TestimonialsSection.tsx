import SharedSlider from "@/components/shared/SharedSlider";
import Image from "next/image";

const testimonials = [
  {
    text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
    name: "Nick Geeza",
    role: "Pastor",
  },
  {
    text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
    name: "Nick Geeza",
    role: "Pastor",
  },
  {
    text: "Have Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum Text Here",
    name: "Nick Geeza",
    role: "Pastor",
  },
];

const TestimonialCard = ({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) => (
  <div className="bg-white rounded-3xl p-8 flex flex-col min-h-[24rem] md:min-h-[26rem]">
    <p className="text-lg text-black leading-relaxed">{testimonial.text}</p>
    <div className="mt-auto pt-4">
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
  </div>
);

export default function TestimonialsSection() {
  return (
    <section className="mx-4 md:p-6 lg:px-15 lg:py-16">
      <div className="flex items-center space-x-4 mb-16">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <span className="text-black font-medium">Testimonials</span>
      </div>

      <SharedSlider
        items={testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial} />
        ))}
      />
    </section>
  );
}