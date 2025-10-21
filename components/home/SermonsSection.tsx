import SharedSlider from "@/components/shared/SharedSlider";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const sermons = [
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/62d28c62e6ff69129d3a51f117f809f87bcc2cd0?width=1176",
    title:
      "ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን",
    isPrimary: true,
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/9ff5a6337cf257ad47c801445b6d85a971c2e24a?width=996",
    title:
      "ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን",
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/b7430c250905c3d420aa65ee9118b11af453915f?width=1453",
    title:
      "ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን",
  },
  {
    src: "https://api.builder.io/api/v1/image/assets/TEMP/62d28c62e6ff69129d3a51f117f809f87bcc2cd0?width=1176",
    title:
      "ራእይ 8 መጋቢ አበበ @MAAMKC ምስራቅ አ.አ መሠረተ ክርስቶስ ቤተ ክርስቲያን",
    isPrimary: true,
  },
];

const SermonCard = ({ sermon }: { sermon: (typeof sermons)[0] }) => (
  <div className="space-y-4">
    {sermon.isPrimary ? (
      <Image
        src={sermon.src}
        alt="Sermon"
        width={1176}
        height={256}
        className="w-full h-64 object-cover rounded-3xl"
      />
    ) : (
      <div className="bg-church-lighter rounded-3xl h-64 flex items-center justify-center">
        <Image
          src={sermon.src}
          alt="Sermon"
          width={996}
          height={256}
          className="w-4/5 h-4/5 object-cover rounded-3xl"
        />
      </div>
    )}
    <h3 className="text-xl text-black">{sermon.title}</h3>
  </div>
);

export default function SermonsSection() {
  return (
    <section className="bg-white rounded-[2rem] px-4 md:px-44 my-8 p-16">
      <div className="flex items-center space-x-4 mb-16">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <span className="text-black font-medium">Sermons</span>
      </div>

      <SharedSlider items={sermons.map((sermon, index) => <SermonCard key={index} sermon={sermon} />)} />

      <div className="text-center mt-8">
        <Button className="bg-church-primary text-white hover:bg-church-secondary rounded-full px-8 py-4">
          Browse Sermons
        </Button>
      </div>
    </section>
  );
}