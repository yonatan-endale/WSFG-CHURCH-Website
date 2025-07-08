import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <SectionWrapper className="bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100/20 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <SectionHeader 
          title="Get in Touch" 
          subtitle="Have questions or want to connect? We're here for you." 
        />
        
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xl leading-relaxed text-slate-700 mb-12">
            Whether you&apos;re seeking prayer, have questions about faith, or want to learn more about our community, we&apos;d love to hear from you.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">📧</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Email Us</h3>
              <p className="text-slate-600 mb-4">Send us a message anytime</p>
              <a href="mailto:contact@maamkc.org" className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                contact@maamkc.org
              </a>
            </div>
            
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">📞</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Call Us</h3>
              <p className="text-slate-600 mb-4">We&apos;re here to talk</p>
              <a href="tel:+251111234567" className="text-green-600 font-medium hover:text-green-700 transition-colors">
                +251 11 123 4567
              </a>
            </div>
            
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">🏠</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Visit Us</h3>
              <p className="text-slate-600 mb-4">Come by our office</p>
              <p className="text-purple-600 font-medium">
                Mon-Fri: 9AM-5PM
              </p>
            </div>
          </div>
          
          {/* Prayer Request Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-3xl text-white">🙏</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Need Prayer?</h3>
              <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
                Our prayer team is dedicated to lifting up your needs, concerns, and thanksgiving. 
                Submit a prayer request and know that you are supported by our loving community.
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="mr-2">🤲</span>
                Submit Prayer Request
              </Button>
            </div>
          </div>
          
          {/* Main CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              Ready to Connect?
            </h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Whether you&apos;re new to faith or looking for a church home, we&apos;d love to meet you and answer any questions you might have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <a href="/contact">
                  <span className="mr-2">💬</span>
                  Send a Message
                </a>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-8 py-3 rounded-full transition-all duration-300"
              >
                <a href="/services">
                  <span className="mr-2">📅</span>
                  Plan Your Visit
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
