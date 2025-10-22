import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function PrayerRequestSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-15 my-8 p-15 mb-24">
      <div className="">
        {/* Top-left badge */}
        <div className="flex items-center space-x-3 mb-12 pl-10">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium text-xl">Prayer request</span>
        </div>
        
        {/* Content row using flex */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 px-10">
          {/* Left: Title */}
          <div className="w-full lg:w-1/3">
            <h2 className="text-5xl lg:text-6xl font-semibold text-black leading-tight">
              Need<br />Prayer?
            </h2>
          </div>
          
          {/* Right: Form */}
          <div className="w-full lg:w-2/3">
            <form className="space-y-8">
              {/* Name field */}
              <div>
                <label className="block text-sm font-medium text-black mb-3">Name</label>
                <Input 
                  placeholder="Amanuel Dagm" 
                  className="border-0 border-b border-gray-300 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-black transition-colors"
                />
              </div>
              
              {/* Email and Phone row */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-black mb-3">Your Email</label>
                  <Input 
                    placeholder="aman@gmail.com" 
                    type="email"
                    className="border-0 border-b border-gray-300 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-3">Your Phone</label>
                  <Input 
                    placeholder="+251 - 989897788" 
                    className="border-0 border-b border-gray-300 rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-black transition-colors"
                  />
                </div>
              </div>
              
              {/* Prayer request textarea */}
              <div>
                <label className="block text-sm font-medium text-black mb-3">Tell us about your prayer request.</label>
                <Textarea 
                  placeholder="Write here..." 
                  className="border-0 border-b border-gray-300 rounded-none bg-transparent px-0 resize-none focus-visible:ring-0 focus-visible:border-black transition-colors min-h-[100px]"
                  rows={3}
                />
              </div>
              
              {/* Submit button */}
              <div className="pt-6">
                <Button className="bg-slate-800 text-white hover:bg-slate-700 rounded-full px-12 py-6 text-base font-medium">
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}