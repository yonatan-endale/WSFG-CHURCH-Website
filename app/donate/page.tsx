import { DonateInfo } from "@/components/donate";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Give with a Grateful Heart</h1>
            <p className="text-xl md:text-2xl/relaxed opacity-90">
              Your generous contributions help us serve our community and spread God&apos;s love
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-4 rounded-xl">
                <a href="#donation-methods">Donate Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-4 rounded-xl bg-transparent text-primary-foreground border-primary-foreground/60 hover:bg-primary-foreground/10">
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <SectionWrapper>
        <SectionHeader
          title="Your Impact"
          subtitle="See how your donations make a difference in our community"
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Community Outreach */}
          <div className="bg-card border rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-all">
            <div className="w-20 h-20 bg-primary/15 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">
              🤝
            </div>
            <h3 className="text-2xl font-bold mb-3">Community Outreach</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Supporting local families in need through food assistance, educational programs, and emergency relief.
            </p>
            <div className="text-primary font-semibold">500+ families served monthly</div>
          </div>

          {/* Youth Programs */}
          <div className="bg-card border rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-all">
            <div className="w-20 h-20 bg-primary/15 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">
              👨‍🎓
            </div>
            <h3 className="text-2xl font-bold mb-3">Youth Programs</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Empowering young people through mentorship, educational support, and character development programs.
            </p>
            <div className="text-primary font-semibold">200+ youth participants</div>
          </div>

          {/* Church Ministry */}
          <div className="bg-card border rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-all">
            <div className="w-20 h-20 bg-primary/15 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">
              ⛪
            </div>
            <h3 className="text-2xl font-bold mb-3">Church Ministry</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Maintaining our facilities, supporting worship services, and providing spiritual resources for our congregation.
            </p>
            <div className="text-primary font-semibold">Growing faith community</div>
          </div>
        </div>
      </SectionWrapper>

      {/* Donation Methods */}
      <SectionWrapper className="bg-muted/40">
        <SectionHeader title="Ways to Give" subtitle="Choose the method that works best for you" />
        <div className="max-w-6xl mx-auto">
          <DonateInfo />
        </div>
      </SectionWrapper>

      {/* Giving Levels */}
      <SectionWrapper>
        <SectionHeader
          title="Suggested Giving Levels"
          subtitle="Every gift, regardless of size, makes a meaningful difference"
        />

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Supporter */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-6 border border-primary/30 hover:shadow-lg transition-all">
            <div className="text-center">
              <div className="text-3xl mb-4">🌱</div>
              <h3 className="text-xl font-bold mb-2">Supporter</h3>
              <div className="text-2xl font-bold text-primary mb-4">$25/month</div>
              <p className="text-muted-foreground text-sm">
                Helps with basic operational costs and community programs.
              </p>
            </div>
          </div>

          {/* Partner */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-6 border border-primary/30 hover:shadow-lg transition-all">
            <div className="text-center">
              <div className="text-3xl mb-4">🌿</div>
              <h3 className="text-xl font-bold mb-2">Partner</h3>
              <div className="text-2xl font-bold text-primary mb-4">$50/month</div>
              <p className="text-muted-foreground text-sm">
                Supports youth programs and educational initiatives.
              </p>
            </div>
          </div>

          {/* Advocate */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-6 border border-primary/30 hover:shadow-lg transition-all">
            <div className="text-center">
              <div className="text-3xl mb-4">🌳</div>
              <h3 className="text-xl font-bold mb-2">Advocate</h3>
              <div className="text-2xl font-bold text-primary mb-4">$100/month</div>
              <p className="text-muted-foreground text-sm">
                Enables expanded outreach and community service projects.
              </p>
            </div>
          </div>

          {/* Champion */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-6 border border-primary/30 hover:shadow-lg transition-all">
            <div className="text-center">
              <div className="text-3xl mb-4">🌟</div>
              <h3 className="text-xl font-bold mb-2">Champion</h3>
              <div className="text-2xl font-bold text-primary mb-4">$200+/month</div>
              <p className="text-muted-foreground text-sm">
                Sponsors major ministry initiatives and facility improvements.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Bible Verse & Encouragement */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl mb-8">📖</div>
            <blockquote className="text-2xl md:text-3xl font-medium mb-6 italic">
              &quot;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&quot;
            </blockquote>
            <cite className="text-xl opacity-80">2 Corinthians 9:7</cite>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <SectionWrapper className="bg-muted/40">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Common questions about giving and donations"
        />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="bg-card rounded-2xl p-6 shadow-sm border">
            <h3 className="text-xl font-semibold mb-2">Is my donation tax-deductible?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Yes, as a registered religious organization, all donations to our church are tax-deductible. We will provide you with a receipt for tax purposes.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-sm border">
            <h3 className="text-xl font-semibold mb-2">How are donations used?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Your donations support our ministry operations, community outreach programs, facility maintenance, and various church activities. We maintain transparency in our financial stewardship.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-sm border">
            <h3 className="text-xl font-semibold mb-2">Can I make a one-time donation?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Absolutely! While we appreciate recurring donations, one-time gifts are equally valued and impactful. You can give whenever you feel led to do so.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Call to Action */}
      <SectionWrapper>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Join us in our mission to serve our community and spread God&apos;s love. Your generous heart can help transform lives and build a stronger community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-4 rounded-xl">
              <a href="#donation-methods">Donate Now</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-4 rounded-xl">
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
