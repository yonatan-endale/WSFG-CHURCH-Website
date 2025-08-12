import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
  <SectionWrapper className="bg-gradient-to-b from-background to-background relative overflow-hidden">
      {/* Background decorative elements */}
  <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <SectionHeader 
          title="Get in Touch" 
          subtitle="Have questions or want to connect? We're here for you." 
        />
        
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xl leading-relaxed text-muted-foreground mb-12">
            Whether you&apos;re seeking prayer, have questions about faith, or want to learn more about our community, we&apos;d love to hear from you.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">📧</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Email Us</h3>
              <p className="text-muted-foreground mb-4">Send us a message anytime</p>
              <a href="mailto:contact@maamkc.org" className="text-primary font-medium hover:opacity-80 transition-colors">
                contact@maamkc.org
              </a>
            </div>
            
            <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">📞</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Call Us</h3>
              <p className="text-muted-foreground mb-4">We&apos;re here to talk</p>
              <a href="tel:+251111234567" className="text-primary font-medium hover:opacity-80 transition-colors">
                +251 11 123 4567
              </a>
            </div>
            
            <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl text-white">🏠</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Visit Us</h3>
              <p className="text-muted-foreground mb-4">Come by our office</p>
              <p className="text-primary font-medium">
                Mon-Fri: 9AM-5PM
              </p>
            </div>
          </div>
          
          {/* Prayer Request Section */}
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/20 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                <span className="text-3xl text-white">🙏</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Need Prayer?</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Our prayer team is dedicated to lifting up your needs, concerns, and thanksgiving. 
                Submit a prayer request and know that you are supported by our loving community.
              </p>
              <Button 
                size="lg" 
                className="bg-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="mr-2">🤲</span>
                Submit Prayer Request
              </Button>
            </div>
          </div>
          
          {/* Main CTA */}
          <div className="text-center">
      <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Connect?
            </h3>
      <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whether you&apos;re new to faith or looking for a church home, we&apos;d love to meet you and answer any questions you might have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
        className="bg-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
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
        className="border-2 border-border text-foreground hover:bg-muted font-semibold px-8 py-3 rounded-full transition-all duration-300"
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
