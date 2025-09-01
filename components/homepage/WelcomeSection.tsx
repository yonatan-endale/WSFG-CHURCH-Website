import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WelcomeSection() {
  return (
    <SectionWrapper className="relative overflow-hidden">
      {/* Decorative background elements */}
  <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <SectionHeader
          title="Welcome Home"
          subtitle="We're so glad you're here with us"
        />

        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xl leading-relaxed text-muted-foreground mb-8">
            Whether you&apos;re new or a long-time member, our church is a place to belong,
            grow, and serve together. Join us for worship, community, and meaningful
            connections every week.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">🙏</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Worship</h3>
              <p className="text-muted-foreground">Join us in meaningful worship services that inspire and uplift.</p>
            </div>

            <div className="text-center p-6 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Community</h3>
              <p className="text-muted-foreground">Build lasting friendships and connections with fellow believers.</p>
            </div>

            <div className="text-center p-6 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Service</h3>
              <p className="text-muted-foreground">Make a difference in our community through acts of love and service.</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
