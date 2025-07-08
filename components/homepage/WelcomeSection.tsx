import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WelcomeSection() {
  return (
    <SectionWrapper className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="relative z-10">
        <SectionHeader
          title="Welcome Home"
          subtitle="We're so glad you're here with us"
        />

        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xl leading-relaxed text-slate-700 mb-8">
            Whether you&apos;re new or a long-time member, our church is a place to belong,
            grow, and serve together. Join us for worship, community, and meaningful
            connections every week.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🙏</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Worship</h3>
              <p className="text-slate-600">Join us in meaningful worship services that inspire and uplift.</p>
            </div>

            <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Community</h3>
              <p className="text-slate-600">Build lasting friendships and connections with fellow believers.</p>
            </div>

            <div className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Service</h3>
              <p className="text-slate-600">Make a difference in our community through acts of love and service.</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
