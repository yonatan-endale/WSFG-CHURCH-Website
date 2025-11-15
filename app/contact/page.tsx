import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/PageHero";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-primary/20">
      <PageHero
        title="Get in Touch"
        subtitle="We'd love to hear from you. Reach out to us with any questions, prayer requests, or just to say hello."
        badge={{
          text: "CONNECT WITH US",
          icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          ),
        }}
      />

      {/* Contact Content */}
      <div className="container mx-auto py-12 px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-card rounded-2xl shadow-xl p-8 border border-border/60">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-primary-foreground"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl border border-border hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-primary-foreground"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <a
                      href="mailto:info@wsmwc.org"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      info@wsmwc.org
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl border border-border hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-primary-foreground"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <a
                      href="tel:0911391258"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      0911391258, 0911987438, 0911424231
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl border border-border hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-primary-foreground"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Address</p>
                    <p className="text-muted-foreground">
                      123 Church Street
                      <br />
                      Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Times */}
            <div className="bg-card rounded-2xl shadow-xl p-8 border border-border/60">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-3">
                <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-primary-foreground"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                Service Times
              </h3>
              <div className="space-y-4 text-muted-foreground text-sm">
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የጸሎትና የአምልኮ ጊዜ / Sunday Service
                  </div>
                  <div>እሁድ / Sunday - ከ 3፡00/ 9:00 am - 6፡30/ 12:30 pm</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የወጣቶች ፕሮግራም / Youth Service
                  </div>
                  <div>እሁድ / Sunday - ከ 10፡00/ 4pm - 12፡00/ 6:00pm</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የትምህርት ጊዜ / Teaching
                  </div>
                  <div>
                    ማክሰኞ / Tuesday - ከ 11፡30/ 5:30 pm - ምሽቱ 1፡30/ 7:30 pm
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የማማከርና የጸሎት ጊዜ / Counseling and Prayer
                  </div>
                  <div>
                    ማክሰኞ ና ሐሙስ / Tuesday & Thursday - በስራ ሰዓት (3:00/9 am -
                    11:30/ 5:30pm)
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የጾምና የጸሎት ጊዜ / Fasting and Prayer
                  </div>
                  <div>አርብ / Friday - ከ 3፡00/ 9:00 am - 7፡00/ 1:00pm</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የጸሎት ጊዜ / Prayer
                  </div>
                  <div>ቅዳሜ / Saturday - ከ 8፡00/2፡00 pm - 12፡00/ 6፡00 pm</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    የታዳጊ ወጣቶች ፕሮግራም / Teenage Service
                  </div>
                  <div>ቅዳሜ / Saturday - ከ 9፡00/ 3:00pm - 11፡00/ 5:00pm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-2xl shadow-xl p-8 border border-border/60">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-primary-foreground"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              Send us a Message
            </h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors bg-background"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors bg-background"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors bg-background"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors bg-background"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors resize-none bg-background"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <Button
                type="submit"
                className="w-full px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </Button>
            </form>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-2xl shadow-xl p-8 border border-border/60 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary-foreground"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-2">
              Visit Us This Sunday
            </h3>

            <p className="text-muted-foreground mb-6">
              Join us for worship, fellowship, and community. Everyone is
              welcome at our church family.
            </p>

            <Button className="px-6 py-3 rounded-lg font-medium">
              Plan Your Visit
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
