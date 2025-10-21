"use client";

import {
  CustomAccordion,
  CustomAccordionContent,
  CustomAccordionItem,
  CustomAccordionTrigger,
} from "@/components/shared/CustomAccordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "What time are your worship services?",
      answer: "Our main worship service is on Sunday mornings at 10:00 AM. We also have a Sunday evening service at 6:00 PM and a midweek prayer meeting on Wednesday at 7:00 PM. Everyone is welcome to join us!"
    },
    {
      question: "Do I need to dress formally to attend?",
      answer: "Come as you are! While some members prefer to dress up, we welcome everyone regardless of how they're dressed. What matters most to us is your presence and your heart to worship."
    },
    {
      question: "Is there programming for children?",
      answer: "Yes! We offer Sunday School for children during the worship service, as well as nursery care for infants and toddlers. Our youth ministry also meets on Friday evenings for ages 12-18."
    },
    {
      question: "How can I get involved in the church?",
      answer: "There are many ways to serve! You can join our worship team, volunteer in children's ministry, participate in community outreach, or join a small group. Contact our office or speak with any of our ministry leaders to find the right fit for you."
    },
    {
      question: "Do you offer Bible study classes?",
      answer: "Absolutely! We have small group Bible studies throughout the week, as well as Sunday School classes for all ages. We also offer special study series and discipleship programs throughout the year."
    },
    {
      question: "How can I support the church financially?",
      answer: "You can give through our online giving platform, mobile money, bank transfer, or in-person during services. All donations are tax-deductible and go directly to supporting our ministry and community outreach programs."
    },
  ];

  return (
    <section className="bg-white rounded-b-[3rem] md:px-34 mt-8 p-8 md:p-16 mb-32">
      <div className="">
        {/* Top-left badge */}
        <div className="flex items-center space-x-3 mb-12 md:pl-10">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">FAQ</span>
        </div>
        
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-16 leading-tight md:pl-10">
          Frequently<br />Asked Questions
        </h2>
        
        {/* FAQ Accordion */}
        <div className="md:px-10">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column */}
            <CustomAccordion type="single" collapsible className="w-full space-y-4">
              {faqs.slice(0, 3).map((faq, index) => (
                <CustomAccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border border-gray-200 rounded-lg px-6 hover:border-gray-300 transition-colors"
                >
                  <CustomAccordionTrigger className="text-left text-base md:text-lg font-medium text-black hover:no-underline">
                    {faq.question}
                  </CustomAccordionTrigger>
                  <CustomAccordionContent className="text-gray-600 text-sm md:text-base">
                    {faq.answer}
                  </CustomAccordionContent>
                </CustomAccordionItem>
              ))}
            </CustomAccordion>

            {/* Right Column */}
            <CustomAccordion type="single" collapsible className="w-full space-y-4">
              {faqs.slice(3, 6).map((faq, index) => (
                <CustomAccordionItem 
                  key={index + 3} 
                  value={`item-${index + 3}`}
                  className="border border-gray-200 rounded-lg px-6 hover:border-gray-300 transition-colors"
                >
                  <CustomAccordionTrigger className="text-left text-base md:text-lg font-medium text-black hover:no-underline">
                    {faq.question}
                  </CustomAccordionTrigger>
                  <CustomAccordionContent className="text-gray-600 text-sm md:text-base">
                    {faq.answer}
                  </CustomAccordionContent>
                </CustomAccordionItem>
              ))}
            </CustomAccordion>
          </div>
        </div>
      </div>
    </section>
  );
}