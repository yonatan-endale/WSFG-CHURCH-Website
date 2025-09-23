import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function PrayerRequestSection() {
  return (
    <section className="bg-white mx-4 mb-8 p-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center space-x-4 mb-16">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium">Prayer request</span>
        </div>
        
        <div className="text-center mb-16">
          <h2 className="text-6xl font-medium text-black leading-tight mb-4">
            Need<br />Prayer?
          </h2>
        </div>
        
        <form className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-black mb-6">Name</label>
                <Input 
                  placeholder="Evan" 
                  className="border-0 border-b border-black/20 rounded-none bg-transparent px-0 focus:border-black"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-black mb-6">Your Email</label>
                <Input 
                  placeholder="evan@microsoft.com" 
                  type="email"
                  className="border-0 border-b border-black/20 rounded-none bg-transparent px-0 focus:border-black"
                />
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-black mb-6">Your Phone</label>
              <Input 
                placeholder="Your number phone" 
                className="border-0 border-b border-black/20 rounded-none bg-transparent px-0 focus:border-black"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-black mb-6">Tell us about your prayer request.</label>
            <Textarea 
              placeholder="Write here..." 
              className="border-0 border-b border-black/20 rounded-none bg-transparent px-0 resize-none focus:border-black"
              rows={4}
            />
          </div>
          
          <div className="text-center">
            <Button className="bg-church-secondary text-white hover:bg-church-accent rounded-full px-16 py-4 text-lg">
              Submit
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}