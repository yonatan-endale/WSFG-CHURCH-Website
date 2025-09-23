import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from 'next/image';

export default function SermonsSection() {
  return (
    <section className="bg-white rounded-[2rem] mx-4 my-8 p-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-16">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <span className="text-black font-medium">Sermons</span>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="space-y-4">
            <Image 
              src="https://api.builder.io/api/v1/image/assets/TEMP/62d28c62e6ff69129d3a51f117f809f87bcc2cd0?width=1176" 
              alt="Sermon" 
              width={1176}
              height={256}
              className="w-full h-64 object-cover rounded-3xl"
            />
            <h3 className="text-xl text-black">ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-church-lighter rounded-3xl h-64 flex items-center justify-center">
              <Image 
                src="https://api.builder.io/api/v1/image/assets/TEMP/9ff5a6337cf257ad47c801445b6d85a971c2e24a?width=996" 
                alt="Sermon" 
                width={996}
                height={256}
                className="w-4/5 h-4/5 object-cover rounded-3xl"
              />
            </div>
            <h3 className="text-xl text-black">ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-church-lighter rounded-3xl h-64 flex items-center justify-center">
              <Image 
                src="https://api.builder.io/api/v1/image/assets/TEMP/b7430c250905c3d420aa65ee9118b11af453915f?width=1453" 
                alt="Sermon" 
                width={1453}
                height={256}
                className="w-4/5 h-4/5 object-cover rounded-3xl"
              />
            </div>
            <h3 className="text-xl text-black">ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን</h3>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex-1 bg-black/10 rounded-full h-1 mr-16">
            <div className="bg-black rounded-full h-1 w-16"></div>
          </div>
          <div className="flex space-x-2">
            <button className="w-16 h-16 bg-church-light rounded-full flex items-center justify-center">
              <ChevronLeft className="w-5 h-5 text-black" />
            </button>
            <button className="w-16 h-16 bg-church-light rounded-full flex items-center justify-center">
              <ChevronRight className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <Button className="bg-church-primary text-white hover:bg-church-secondary rounded-full px-8 py-4">
            Browse Sermons
          </Button>
        </div>
      </div>
    </section>
  );
}