import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <SectionWrapper className="bg-gradient-to-r from-background to-background relative">
      {/* Decorative elements */}
  <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
  <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <SectionHeader 
          title="About Our Church" 
          subtitle="A community built on faith, love, and service"
        />
        
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Main content */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                We are a welcoming community dedicated to faith, service, and fellowship.
                Our mission is to share hope, love, and support with everyone who walks
                through our doors.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                For over decades, we have been a beacon of hope in our community, 
                providing spiritual guidance, support, and a place where families 
                can grow together in faith.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium">Family-oriented</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium">Community focused</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium">All are welcome</span>
                </div>
              </div>
            </div>
            
            {/* Right side - Stats/Features */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-xl shadow-md border border-white/30">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground font-medium">Members</div>
              </div>
              
              <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-xl shadow-md border border-white/30">
                <div className="text-3xl font-bold text-primary mb-2">25+</div>
                <div className="text-sm text-muted-foreground font-medium">Years Serving</div>
              </div>
              
              <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-xl shadow-md border border-white/30">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground font-medium">Programs</div>
              </div>
              
              <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-xl shadow-md border border-white/30">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <div className="text-sm text-muted-foreground font-medium">Love Shared</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
