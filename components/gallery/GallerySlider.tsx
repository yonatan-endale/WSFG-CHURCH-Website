'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import { useId, useState } from 'react';

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface GallerySliderProps {
  images: GalleryImage[];
  title?: string;
  autoplay?: boolean;
}

export function GallerySlider({ images, title = 'Gallery', autoplay = false }: GallerySliderProps) {
  const sliderId = useId().replace(/:/g, '');
  const uniqueId = `gallery-${sliderId}`;
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const openLightbox = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (selectedIndex + 1) % images.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = selectedIndex === 0 ? images.length - 1 : selectedIndex - 1;
    setSelectedIndex(prevIndex);
    setSelectedImage(images[prevIndex]);
  };

  return (
    <section className="space-y-8 py-12">
      <div className="flex items-center gap-6">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
        <div className="relative">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground px-8 py-3 bg-gradient-to-r from-card via-muted to-card rounded-full shadow-lg border-2 border-border backdrop-blur-sm">
            {title}
          </h2>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/40 to-accent/30 rounded-full blur-xl -z-10" />
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
      </div>

      <div className="relative overflow-visible px-2">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={32}
          slidesPerView={1}
          navigation={{
            nextEl: `.swiper-button-next-${uniqueId}`,
            prevEl: `.swiper-button-prev-${uniqueId}`,
          }}
          pagination={{
            el: `.swiper-pagination-${uniqueId}`,
            clickable: true,
            dynamicBullets: true,
            dynamicMainBullets: 3,
          }}
          autoplay={autoplay ? { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
          loop={images.length > 3}
          breakpoints={{
            640: { slidesPerView: 1.2, spaceBetween: 24 },
            768: { slidesPerView: 2, spaceBetween: 28 },
            1024: { slidesPerView: 2.5, spaceBetween: 32 },
            1280: { slidesPerView: 3, spaceBetween: 36 },
            1536: { slidesPerView: 3.5, spaceBetween: 40 },
          }}
          className="pb-16 overflow-visible"
        >
          {images.map((img, i) => (
            <SwiperSlide key={img.src + i}>
              <figure 
                className="group relative overflow-hidden rounded-2xl shadow-lg border border-border bg-card cursor-pointer"
                onClick={() => openLightbox(img, i)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-200" />
                  <div className="absolute top-3 right-3 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 border border-border group-hover:scale-105">
                    {/* Enlarge / fullscreen icon (arrows to corners) */}
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
                    </svg>
                  </div>
                </div>
                {img.caption && (
                  <figcaption className="p-4 text-sm font-medium text-foreground/80 bg-card">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 bg-primary rounded-full flex-shrink-0" />
                      {img.caption}
                    </div>
                  </figcaption>
                )}
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={`swiper-button-prev-${uniqueId} absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-card rounded-full shadow-lg border border-border flex items-center justify-center cursor-pointer hover:bg-muted transition-colors`}>
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </div>
        <div className={`swiper-button-next-${uniqueId} absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-card rounded-full shadow-lg border border-border flex items-center justify-center cursor-pointer hover:bg-muted transition-colors`}>
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </div>
        <div className={`swiper-pagination-${uniqueId}`} style={{
          position: 'absolute',
          bottom: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'auto',
          textAlign: 'center'
        }} />
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Previous Button */}
            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Next Button */}
            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={1200}
                height={800}
                className="max-w-full max-h-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              {selectedImage.caption && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-lg backdrop-blur-sm">
                  {selectedImage.caption}
                </div>
              )}

              {/* Image Counter */}
              {images.length > 1 && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm text-sm">
                  {selectedIndex + 1} / {images.length}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
