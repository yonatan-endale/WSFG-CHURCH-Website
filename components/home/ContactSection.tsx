import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-15 my-8 p-16 mb-34">
      <div className="">
        {/* Top-left badge */}
        <div className="flex items-center space-x-3 mb-12 pl-10">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">What is next</span>
        </div>

        {/* Content row using flex */}
        <div className="flex flex-col gap-16 lg:gap-20 px-10">
          {/* Top: Title and description in row */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-24">
            {/* Left: Title */}
            <div className="w-full lg:w-1/3">
              <h2 className="text-4xl lg:text-5xl font-semibold text-black leading-tight">
                Ready to Join Our Family?
              </h2>
            </div>

            {/* Right: Description */}
            <div className="w-full lg:w-1/2 flex items-center">
              <p className="text-xl text-gray-700 leading-relaxed">
                We can&apos;t wait to meet you! Take the next step in your faith
                journey with us.
              </p>
            </div>
          </div>

          {/* Bottom: Contact cards in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Email Card */}
            <div className="bg-gray-100 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-teal-800 rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black">Email Us</h3>
              <p className="text-sm text-gray-600">Send us a message anytime</p>
              <a
                href="mailto:info@wsmwc.org"
                className="text-sm text-teal-800 hover:underline block"
              >
                info@wsmwc.org
              </a>
            </div>

            {/* Phone Card */}
            <div className="bg-gray-100 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-teal-800 rounded-full flex items-center justify-center mx-auto">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black">Call Us</h3>
              <p className="text-sm text-gray-600">We&apos;re here to talk</p>
              <a
                href="tel:0911391258"
                className="text-sm text-teal-800 hover:underline block"
              >
                0911391258, 0911987438, 0911424231
              </a>
            </div>

            {/* Visit Card */}
            <div className="bg-gray-100 rounded-2xl p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-teal-800 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-black">Visit Us</h3>
              <p className="text-sm text-gray-600">Come by our office</p>
              <p className="text-sm text-teal-800 font-medium">
                Mon-Fri: 9AM-5PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
