"use client";

import React from "react";
import Image from "next/image";
import { WobbleCard } from "@/components/ui/wobble-card";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10 overflow-hidden">
      {/* Grainy background overlay */}
      <div
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <PageHero
        title="Our Ministries & Services"
        subtitle="Discover opportunities to worship, grow, and serve in our community of faith."
        badge={{ text: "MINISTRIES", icon: <span>⛪</span> }}
      />

      <div className="container mx-auto pt-16 pb-24 px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
          <WobbleCard
            containerClassName="col-span-1 lg:col-span-2 h-full bg-blue-800 min-h-[500px] lg:min-h-[300px]"
            className=""
          >
            <div className="max-w-md">
              <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
                እሁድ / Sunday Services
              </h2>
              <p className="mt-6 text-left text-base/6 text-neutral-200">
                Join us every Sunday for worship, fellowship, and spiritual
                growth.
              </p>
              <div className="mt-6 space-y-2 text-sm text-neutral-300">
                <p>
                  🕘 ከ 3፡00/ 9:00 am - 6፡30/ 12:30 pm - የጸሎትና የአምልኮ ጊዜ / Sunday
                  Service
                </p>
                <p>
                  🕓 ከ 10፡00/ 4pm - 12፡00/ 6:00pm - የወጣቶች ፕሮግራም / Youth Service
                </p>
              </div>
            </div>
            <Image
              src="/cross.png"
              width={400}
              height={400}
              alt="church cross"
              className="absolute -right-4 lg:-right-[40%] grayscale filter -bottom-10 object-contain rounded-2xl opacity-30"
            />
          </WobbleCard>

          <WobbleCard containerClassName="col-span-1 min-h-[300px] bg-green-700">
            <h2 className="max-w-80 text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              ማክሰኞ / Tuesday
            </h2>
            <p className="mt-6 max-w-[26rem] text-left text-base/6 text-neutral-200">
              Teaching and counseling sessions throughout the week.
            </p>
            <div className="mt-6 space-y-2 text-sm text-neutral-300">
              <p>
                📖 ከ 11፡30/ 5:30 pm - ምሽቱ 1፡30/ 7:30 pm - የትምህርት ጊዜ / Teaching
              </p>
              <p>
                🙏 የማማከርና የጸሎት ጊዜ - በስራ ሰዓት / Counseling & Prayer (working
                hours)
              </p>
            </div>
          </WobbleCard>

          <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-purple-800 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
            <div className="max-w-sm">
              <h2 className="max-w-sm md:max-w-lg text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
                Join our growing community of faith and service
              </h2>
              <p className="mt-6 max-w-[26rem] text-left text-base/6 text-neutral-200">
                From youth ministry to community outreach, children&apos;s
                programs to senior fellowship - find your place to grow and
                serve.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-purple-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Get Involved
                </button>
                <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Contact Us
                </button>
              </div>
            </div>
            <div className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 opacity-20">
              <div className="w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            </div>
          </WobbleCard>
        </div>

        {/* Additional Services Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center relative overflow-hidden">
            {/* Grainy overlay for individual cards */}
            <div
              className="absolute inset-0 w-full h-full opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter2)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <div className="text-4xl mb-6">🙏</div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                የጾምና የጸሎት ጊዜ / Fasting and Prayer
              </h3>
              <p className="text-muted-foreground mb-4">
                አርብ / Friday - ከ 3፡00/ 9:00 am - 7፡00/ 1:00pm
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center relative overflow-hidden">
            {/* Grainy overlay for individual cards */}
            <div
              className="absolute inset-0 w-full h-full opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter3'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter3)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <div className="text-4xl mb-6">🙏</div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                የጸሎት ጊዜ / Prayer
              </h3>
              <p className="text-muted-foreground mb-4">
                ቅዳሜ / Saturday - ከ 8፡00/2፡00 pm - 12፡00/ 6፡00 pm
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center relative overflow-hidden">
            {/* Grainy overlay for individual cards */}
            <div
              className="absolute inset-0 w-full h-full opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter4'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter4)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <div className="text-4xl mb-6">👥</div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                የታዳጊ ወጣቶች ፕሮግራም / Teenage Service
              </h3>
              <p className="text-muted-foreground mb-4">
                ቅዳሜ / Saturday - ከ 9፡00/ 3:00pm - 11፡00/ 5:00pm
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-24">
          <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-background/60 backdrop-blur-sm p-12 md:p-16 shadow-xl">
            {/* Grainy overlay for CTA section */}
            <div
              className="absolute inset-0 w-full h-full opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter5'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter5)'/%3E%3C/svg%3E")`,
              }}
            />
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-1/2 left-1/3 w-72 h-72 -translate-y-1/2 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute top-1/2 right-1/4 w-80 h-80 -translate-y-1/2 bg-primary/5 rounded-full blur-3xl" />
            </div>
            <div className="relative text-center max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Not Sure Where to Start?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We&apos;re here to guide you. Reach out and we&apos;ll help you
                connect with the right ministry for this season of your journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button asChild size="lg" className="px-10 py-4">
                  <a href="/contact">Contact Us</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="px-10 py-4"
                >
                  <a href="/get-involved">Get Involved</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
