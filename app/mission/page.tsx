import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function MissionPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Mission
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
              Spreading love, hope, and faith throughout our community and beyond
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <SectionWrapper>
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            title="What Drives Us Forward" 
            subtitle="Our core mission and values guide everything we do"
          />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                  <span className="text-3xl">✝️</span>
                  Our Mission
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  At Misrak Addis Ababa Meserete Krestos Church, our mission is to spread the love and teachings of Jesus Christ through worship, community service, and outreach programs. We are committed to creating a welcoming environment where everyone can grow in their faith and find a sense of belonging.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                  <span className="text-3xl">🌟</span>
                  Our Vision
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To be a beacon of hope and transformation in our community, inspiring individuals and families to live purpose-filled lives rooted in faith, love, and service to others.
                </p>
              </div>
            </div>
            
            {/* Mission Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/20">
                <div className="aspect-square bg-gradient-to-br from-blue-200 to-indigo-300 rounded-xl flex items-center justify-center text-8xl shadow-inner">
                  ⛪
                </div>
                <p className="text-center mt-4 text-gray-600 font-medium">
                  Our Church Community
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Core Values */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide our ministry and community life
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Faith */}
            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/20 rounded-2xl p-8 text-center border-2 border-blue-200 hover:shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🙏
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Faith</h3>
              <p className="text-gray-600 leading-relaxed">
                Deepening our relationship with God through prayer, worship, and studying His word together as a community of believers.
              </p>
            </div>

            {/* Love */}
            <div className="bg-gradient-to-br from-rose-500/10 to-rose-600/20 rounded-2xl p-8 text-center border-2 border-rose-200 hover:shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ❤️
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Love</h3>
              <p className="text-gray-600 leading-relaxed">
                Showing Christ&apos;s love through compassion, kindness, and unconditional acceptance of all people regardless of background.
              </p>
            </div>

            {/* Service */}
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/20 rounded-2xl p-8 text-center border-2 border-green-200 hover:shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🤝
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Actively serving our community through outreach programs, volunteer work, and meeting the needs of those around us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ministry Areas */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Ministry Areas
            </h2>
            <p className="text-xl text-gray-600">
              How we live out our mission in practical ways
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Worship & Discipleship */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-purple-200 to-purple-300 rounded-xl p-4 text-4xl flex-shrink-0">
                  📖
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Worship & Discipleship</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Creating meaningful worship experiences and opportunities for spiritual growth through Bible study, prayer groups, and discipleship programs.
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Sunday Worship Services
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Weekly Bible Studies
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Prayer Meetings
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Community Outreach */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-amber-200 to-amber-300 rounded-xl p-4 text-4xl flex-shrink-0">
                  🌍
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Community Outreach</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Reaching beyond our walls to serve the local community through various programs that address real needs and share God&apos;s love.
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Food Distribution Programs
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Community Service Projects
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Educational Support
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Family Ministry */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-blue-200 to-blue-300 rounded-xl p-4 text-4xl flex-shrink-0">
                  👨‍👩‍👧‍👦
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Family Ministry</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Supporting families at every stage of life with programs designed to strengthen relationships and build strong foundations of faith.
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Children&apos;s Ministry
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Youth Programs
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Marriage Support
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Fellowship & Community */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-green-200 to-green-300 rounded-xl p-4 text-4xl flex-shrink-0">
                  🎉
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Fellowship & Community</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Building lasting relationships and creating a sense of belonging through fellowship events, small groups, and community gatherings.
                  </p>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Small Group Ministries
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Community Events
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Fellowship Meals
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us in Our Mission
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Whether you&apos;re looking to deepen your faith, serve your community, or find a church family, 
              we invite you to be part of what God is doing through our church.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/get-involved" 
                className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors font-semibold text-lg"
              >
                Get Involved
              </a>
              <a 
                href="/contact" 
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-colors font-semibold text-lg"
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
