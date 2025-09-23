"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

export default function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
    "Lorem Ipsum Text Here Lorem Ipsum Text Here Lorem Ipsum",
  ];

  return (
    <section className="bg-white rounded-t-[2rem] mx-4 mt-8 p-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">FAQ</span>
        </div>
        
        <h2 className="text-5xl font-medium text-black mb-16 leading-tight">
          Frequently<br />Asked Questions
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 border-b border-gray-200">
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between text-left"
              >
                <span className="text-xl text-gray-800 font-normal pr-4">{faq}</span>
                <div className="w-16 h-16 bg-church-light rounded-full flex items-center justify-center flex-shrink-0">
                  <Plus className="w-6 h-6 text-black" />
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}