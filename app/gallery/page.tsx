'use client';

import { GallerySlider } from '@/components/gallery';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { PageHero } from "@/components/ui/PageHero";

const images = [
  { src: '/cross.png', alt: 'Sacred Cross', caption: 'Symbol of Our Faith & Salvation' },
  { src: '/globe.svg', alt: 'Global Mission', caption: 'Reaching Communities Worldwide' },
  { src: '/window.svg', alt: 'Church Window', caption: 'Light of Hope & Community' },
  { src: '/vercel.svg', alt: 'Innovation', caption: 'Embracing Modern Technology' },
  { src: '/next.svg', alt: 'Progress', caption: 'Moving Forward in Faith' },
  { src: '/file.svg', alt: 'Scripture', caption: 'God\'s Written Word' },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const allImages = images.concat(images); // All images for the masonry grid

  const openLightbox = (image: typeof images[0], index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const nextImage = useCallback(() => {
    const nextIndex = (selectedIndex + 1) % allImages.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(allImages[nextIndex]);
  }, [selectedIndex, allImages]);

  const prevImage = useCallback(() => {
    const prevIndex = selectedIndex === 0 ? allImages.length - 1 : selectedIndex - 1;
    setSelectedIndex(prevIndex);
    setSelectedImage(allImages[prevIndex]);
  }, [selectedIndex, allImages]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      
      if (e.key === 'ArrowLeft') {
        prevImage();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, selectedIndex, allImages.length, nextImage, prevImage, closeLightbox]);
  return (
  <main className="min-h-screen bg-gradient-to-br from-muted via-muted to-secondary/30">
      {/* Enhanced Hero */}
      <PageHero
        title="Church Gallery"
        subtitle="Moments of worship, fellowship, and community life captured in images."
        badge={{ text: "GALLERY", icon: <span>🖼️</span> }}
      />

      <div className="container mx-auto py-16 px-4 max-w-7xl">
  <GallerySlider images={images} title="Featured Highlights" autoplay />

        {/* Enhanced Masonry Grid */}
        <section className="mt-20">
          <div className="flex items-center gap-6 mb-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
            <div className="relative">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground px-8 py-3 bg-gradient-to-r from-card via-muted to-card rounded-full shadow-lg border-2 border-border backdrop-blur-sm">
                Gallery Collection
              </h2>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/40 to-accent/30 rounded-full blur-xl -z-10" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {allImages.map((img, i) => (
              <figure 
                key={i} 
                className="break-inside-avoid overflow-hidden rounded-2xl shadow-lg border border-border bg-card group cursor-pointer"
                onClick={() => openLightbox(img, i)}
              >
                <div className="relative overflow-hidden">
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    width={800} 
                    height={600} 
                    className="w-full h-auto object-cover" 
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-200" />
                  <div className="absolute top-3 right-3 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-border">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                {img.caption && (
                  <figcaption className="p-4 text-sm font-medium text-foreground/80 bg-card">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 bg-primary rounded-full flex-shrink-0" />
                      <span>{img.caption}</span>
                    </div>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg">
              Load More Photos
            </button>
          </div>
        </section>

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
              {allImages.length > 1 && (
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
              {allImages.length > 1 && (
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
                {allImages.length > 1 && (
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm text-sm">
                    {selectedIndex + 1} / {allImages.length}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
		</main>
	);
}
