import { DonateInfo } from "@/components/donate";

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 via-emerald-700 to-teal-800 text-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Give with a Grateful Heart
            </h1>
            <p className="text-xl md:text-2xl text-green-100 leading-relaxed">
              Your generous contributions help us serve our community and spread God&apos;s love
            </p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Your Impact
            </h2>
            <p className="text-xl text-gray-600">
              See how your donations make a difference in our community
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Community Outreach */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🤝
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Community Outreach</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Supporting local families in need through food assistance, educational programs, and emergency relief.
              </p>
              <div className="text-green-600 font-semibold">
                500+ families served monthly
              </div>
            </div>

            {/* Youth Programs */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                👨‍🎓
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Youth Programs</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Empowering young people through mentorship, educational support, and character development programs.
              </p>
              <div className="text-green-600 font-semibold">
                200+ youth participants
              </div>
            </div>

            {/* Church Ministry */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ⛪
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Church Ministry</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Maintaining our facilities, supporting worship services, and providing spiritual resources for our congregation.
              </p>
              <div className="text-green-600 font-semibold">
                Growing faith community
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Ways to Give
              </h2>
              <p className="text-xl text-gray-600">
                Choose the method that works best for you
              </p>
            </div>
            
            <DonateInfo />
          </div>
        </div>
      </section>

      {/* Giving Levels */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Suggested Giving Levels
              </h2>
              <p className="text-xl text-gray-600">
                Every gift, regardless of size, makes a meaningful difference
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {/* Supporter */}
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/20 rounded-2xl p-6 border-2 border-blue-200 hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-3xl mb-4">🌱</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Supporter</h3>
                  <div className="text-2xl font-bold text-blue-600 mb-4">$25/month</div>
                  <p className="text-gray-600 text-sm">
                    Helps with basic operational costs and community programs.
                  </p>
                </div>
              </div>

              {/* Partner */}
              <div className="bg-gradient-to-br from-green-500/10 to-green-600/20 rounded-2xl p-6 border-2 border-green-200 hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-3xl mb-4">🌿</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Partner</h3>
                  <div className="text-2xl font-bold text-green-600 mb-4">$50/month</div>
                  <p className="text-gray-600 text-sm">
                    Supports youth programs and educational initiatives.
                  </p>
                </div>
              </div>

              {/* Advocate */}
              <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/20 rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-3xl mb-4">🌳</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Advocate</h3>
                  <div className="text-2xl font-bold text-purple-600 mb-4">$100/month</div>
                  <p className="text-gray-600 text-sm">
                    Enables expanded outreach and community service projects.
                  </p>
                </div>
              </div>

              {/* Champion */}
              <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/20 rounded-2xl p-6 border-2 border-amber-200 hover:shadow-lg transition-all duration-300">
                <div className="text-center">
                  <div className="text-3xl mb-4">🌟</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Champion</h3>
                  <div className="text-2xl font-bold text-amber-600 mb-4">$200+/month</div>
                  <p className="text-gray-600 text-sm">
                    Sponsors major ministry initiatives and facility improvements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bible Verse & Encouragement */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl mb-8">📖</div>
            <blockquote className="text-2xl md:text-3xl font-medium mb-6 italic">
              &quot;Each of you should give what you have decided in your heart to give, 
              not reluctantly or under compulsion, for God loves a cheerful giver.&quot;
            </blockquote>
            <cite className="text-xl text-blue-200">2 Corinthians 9:7</cite>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about giving and donations
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Is my donation tax-deductible?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Yes, as a registered religious organization, all donations to our church are tax-deductible. 
                  We will provide you with a receipt for tax purposes.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
                <h3 className="text-xl font-bold text-gray-800 mb-3">How are donations used?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your donations support our ministry operations, community outreach programs, facility maintenance, 
                  and various church activities. We maintain transparency in our financial stewardship.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Can I make a one-time donation?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Absolutely! While we appreciate recurring donations, one-time gifts are equally valued and impactful. 
                  You can give whenever you feel led to do so.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join us in our mission to serve our community and spread God&apos;s love. 
              Your generous heart can help transform lives and build a stronger community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#donation-methods" 
                className="px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold text-lg"
              >
                Donate Now
              </a>
              <a 
                href="/contact" 
                className="px-8 py-4 bg-white text-green-600 border-2 border-green-600 rounded-xl hover:bg-green-50 transition-colors font-semibold text-lg"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
