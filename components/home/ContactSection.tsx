export default function ContactSection() {
  return (
    <section className="bg-white mx-4 p-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div className="space-y-16">
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-black font-medium">What is next</span>
            </div>
            <h2 className="text-4xl font-medium text-black leading-tight">
              Ready to Join Our Family?
            </h2>
          </div>
        </div>
        
        <div className="space-y-8">
          <p className="text-xl text-church-secondary">
            We can&apos;t wait to meet you! Take the next step in your faith journey with us.
          </p>
          
          <div className="grid gap-6">
            <div className="bg-church-lighter rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-church-accent rounded-full flex items-center justify-center mx-auto">
                <span className="text-white text-xl">📧</span>
              </div>
              <h3 className="text-xl font-bold text-church-secondary">Email Us</h3>
              <p className="text-church-accent">Send us a message anytime</p>
              <a href="mailto:contact@maamkc.org" className="text-church-accent hover:underline">
                contact@maamkc.org
              </a>
            </div>
            
            <div className="bg-church-lighter rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-church-accent rounded-full flex items-center justify-center mx-auto">
                <span className="text-white text-xl">📞</span>
              </div>
              <h3 className="text-xl font-bold text-church-secondary">Call Us</h3>
              <p className="text-church-accent">We&apos;re here to talk</p>
              <a href="tel:+251111234567" className="text-church-accent hover:underline">
                +251 11 123 4567
              </a>
            </div>
            
            <div className="bg-church-lighter rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-church-accent rounded-full flex items-center justify-center mx-auto">
                <span className="text-white text-xl">🏠</span>
              </div>
              <h3 className="text-xl font-bold text-church-secondary">Visit Us</h3>
              <p className="text-church-accent">Come by our office</p>
              <p className="text-church-accent">Mon-Fri: 9AM-5PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}