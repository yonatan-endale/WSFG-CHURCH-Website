import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PageHero } from "@/components/ui/PageHero";

export default function MissionPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <PageHero
        title="Our Mission"
        subtitle="Spreading love, hope, and faith throughout our community and beyond"
        badge={{ text: "WHO WE ARE", icon: <span>✨</span> }}
      />

      {/* Mission Statement */}
      <SectionWrapper>
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            title="What Drives Us Forward" 
            subtitle="Our core mission and values guide everything we do"
          />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
                <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <span className="text-3xl">✝️</span>
                  Our Mission
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Misrak Addis Ababa Meserete Krestos Church, our mission is to spread the love and teachings of Jesus Christ through worship, community service, and outreach programs. We are committed to creating a welcoming environment where everyone can grow in their faith and find a sense of belonging.
                </p>
              </div>
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
                <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                  <span className="text-3xl">🌟</span>
                  Our Vision
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be a beacon of hope and transformation in our community, inspiring individuals and families to live purpose-filled lives rooted in faith, love, and service to others.
                </p>
              </div>
            </div>
            
            {/* Mission Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/15 via-secondary/20 to-accent/20 rounded-2xl p-8 backdrop-blur-sm border border-border/50">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/30 rounded-xl flex items-center justify-center text-8xl shadow-inner">
                  ⛪
                </div>
                <p className="text-center mt-4 text-muted-foreground font-medium">
                  Our Church Community
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Core Values */}
      <section className="py-20 bg-background/60">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide our ministry and community life
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Faith */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-8 text-center border border-primary/30 hover:shadow-md transition-all duration-300">
              <div className="w-20 h-20 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🙏
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Faith</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deepening our relationship with God through prayer, worship, and studying His word together as a community of believers.
              </p>
            </div>

            {/* Love */}
            <div className="bg-gradient-to-br from-destructive/10 to-destructive/20 rounded-2xl p-8 text-center border border-destructive/30 hover:shadow-md transition-all duration-300">
              <div className="w-20 h-20 bg-destructive/15 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ❤️
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Love</h3>
              <p className="text-muted-foreground leading-relaxed">
                Showing Christ&apos;s love through compassion, kindness, and unconditional acceptance of all people regardless of background.
              </p>
            </div>

            {/* Service */}
            <div className="bg-gradient-to-br from-accent/10 to-accent/20 rounded-2xl p-8 text-center border border-accent/40 hover:shadow-md transition-all duration-300">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                🤝
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Service</h3>
              <p className="text-muted-foreground leading-relaxed">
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Ministry Areas
            </h2>
            <p className="text-xl text-muted-foreground">
              How we live out our mission in practical ways
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Worship & Discipleship */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-primary/20 to-primary/30 rounded-xl p-4 text-4xl flex-shrink-0">
                  📖
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Worship & Discipleship</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Creating meaningful worship experiences and opportunities for spiritual growth through Bible study, prayer groups, and discipleship programs.
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Sunday Worship Services
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Weekly Bible Studies
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Prayer Meetings
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Community Outreach */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-accent/20 to-accent/30 rounded-xl p-4 text-4xl flex-shrink-0">
                  🌍
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Community Outreach</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Reaching beyond our walls to serve the local community through various programs that address real needs and share God&apos;s love.
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Food Distribution Programs
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Community Service Projects
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Educational Support
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Family Ministry */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-secondary/30 to-secondary/40 rounded-xl p-4 text-4xl flex-shrink-0">
                  👨‍👩‍👧‍👦
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Family Ministry</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Supporting families at every stage of life with programs designed to strengthen relationships and build strong foundations of faith.
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Children&apos;s Ministry
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Youth Programs
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Marriage Support
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Fellowship & Community */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-border/50">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-accent/25 to-accent/40 rounded-xl p-4 text-4xl flex-shrink-0">
                  🎉
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Fellowship & Community</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Building lasting relationships and creating a sense of belonging through fellowship events, small groups, and community gatherings.
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Small Group Ministries
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      Community Events
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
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
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us in Our Mission
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Whether you&apos;re looking to deepen your faith, serve your community, or find a church family, 
              we invite you to be part of what God is doing through our church.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-involved"
                className="px-8 py-4 bg-primary-foreground text-primary rounded-xl hover:bg-primary-foreground/90 transition-colors font-semibold text-lg"
              >
                Get Involved
              </a>
              <a
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-primary-foreground text-primary-foreground rounded-xl hover:bg-primary-foreground hover:text-primary transition-colors font-semibold text-lg"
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
