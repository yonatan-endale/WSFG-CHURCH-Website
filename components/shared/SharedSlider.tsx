"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/shared/carousel";
import Autoplay from "embla-carousel-autoplay";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

interface SharedSliderProps {
  items: ReactNode[];
  options?: Omit<ComponentProps<typeof Carousel>, "children">;
  showArrows?: boolean;
}

const SharedSlider = ({
  items,
  options,
  showArrows = true,
}: SharedSliderProps) => {
  const plugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));
  const [api, setApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);

  const onSelect = useCallback(() => {
    if (!api) {
      return;
    }
    setCurrentSlide(api.selectedScrollSnap() + 1);
    setTotalSlides(api.scrollSnapList().length);
  }, [api]);

  useEffect(() => {
    if (!api) {
      return;
    }

    setTotalSlides(api.scrollSnapList().length);
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
  }, [api, onSelect]);

  const scrollProgress = totalSlides > 0 ? (currentSlide / totalSlides) * 100 : 0;

  return (
    <div>
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        {...options}
      >
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">{item}</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {showArrows && (
          <div className="flex justify-between items-center mt-8">
            <div className="flex-1 bg-black/10 rounded-full h-1 mr-4">
              <div
                className="bg-black rounded-full h-1"
                style={{ width: `${scrollProgress}%` }}
              ></div>
            </div>
            <div className="flex space-x-2">
              <CarouselPrevious className="static -translate-y-0 h-12 w-12 rounded-full bg-church-light" />
              <CarouselNext className="static -translate-y-0 h-12 w-12 rounded-full bg-church-light" />
            </div>
          </div>
        )}
      </Carousel>
    </div>
  );
};

export default SharedSlider;
