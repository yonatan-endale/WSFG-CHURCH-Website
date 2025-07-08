import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-200 via-yellow-100 to-orange-200 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-300/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center text-slate-800 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Join Our Family?
          </h2>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto opacity-80">
            We can&apos;t wait to meet you! Take the next step in your faith journey with us.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Map and location info */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
              Find Us Here
            </h3>
            
            <div className="rounded-xl overflow-hidden shadow-lg mb-6">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2786.489932643493!2d38.79943117674586!3d9.000475683046657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8518ab11e6a9%3A0xf9a9f8b9e4a56fe4!2sMisrak%20Meseret%20Kiristos%20Church%20(MKC)!5e0!3m2!1sen!2sro!4v1751962433590!5m2!1sen!2sro" 
                width="100%" 
                height="250" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
            
            <div className="space-y-3 text-slate-700">
              <div className="flex items-center gap-3">
                <span className="text-blue-600">📍</span>
                <span className="font-medium">Misrak Meseret Kiristos Church</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-600">🕐</span>
                <span>Sunday Service: 10:00 AM</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-purple-600">📞</span>
                <span>+251 11 123 4567</span>
              </div>
            </div>
            
            <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <span className="mr-2">🗺️</span>
              Get Directions
            </Button>
          </div>
          
          {/* Right side - Visit planning */}
          <div className="text-slate-800 space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-6">Plan Your Visit</h3>
              <div className="space-y-6">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200/50 shadow-lg">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">👋</span>
                    </div>
                    <h4 className="text-xl font-semibold">First Time?</h4>
                  </div>
                  <p className="opacity-80">
                    Our welcome team will greet you and help you feel at home. No need to dress up - come as you are!
                  </p>
                </div>
                
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200/50 shadow-lg">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">👨‍👩‍👧‍👦</span>
                    </div>
                    <h4 className="text-xl font-semibold">Bring the Family</h4>
                  </div>
                  <p className="opacity-80">
                    We have programs for all ages including children&apos;s ministry and youth activities.
                  </p>
                </div>
                
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200/50 shadow-lg">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">💬</span>
                    </div>
                    <h4 className="text-xl font-semibold">Stay Connected</h4>
                  </div>
                  <p className="opacity-80">
                    Join our online community and never miss important updates about events and services.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="flex-1 bg-amber-600 text-white hover:bg-amber-700 font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="mr-2">📅</span>
                Plan Your Visit
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="flex-1 border-2 border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white font-semibold py-4 rounded-xl transition-all duration-300"
              >
                <span className="mr-2">💬</span>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
