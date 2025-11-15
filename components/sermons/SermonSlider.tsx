'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { SermonVideo } from './SermonVideo';
import { useId } from 'react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Sermon {
  title: string;
  url: string;
}

interface SermonSliderProps {
  sermons: Sermon[];
  title: string;
}

export function SermonSlider({ sermons, title }: SermonSliderProps) {
  const sliderId = useId().replace(/:/g, '');
  const uniqueId = `slider-${sliderId}`;
  
  return (
    <section className="space-y-6 py-4">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 px-6 py-2 bg-white rounded-full shadow-md border-2 border-blue-200">
          {title}
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
      </div>

      <div className="relative overflow-visible py-4">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            nextEl: `.swiper-button-next-${uniqueId}`,
            prevEl: `.swiper-button-prev-${uniqueId}`,
          }}
          pagination={{
            el: `.swiper-pagination-${uniqueId}`,
            clickable: true,
            dynamicBullets: true,
          }}
          // autoplay is disabled
          breakpoints={{
            640: {
              slidesPerView: 1.5,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2.5,
            },
            1280: {
              slidesPerView: 3,
            },
          }}
          className="pb-12 overflow-visible"
        >
          {sermons.map((sermon, index) => (
            <SwiperSlide key={`${sermon.title}-${index}`}>
              <SermonVideo title={sermon.title} url={sermon.url} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className={`swiper-button-prev-${uniqueId} absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors group`}>
          <svg className="w-6 h-6 text-blue-600 group-hover:text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>

        <div className={`swiper-button-next-${uniqueId} absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors group`}>
          <svg className="w-6 h-6 text-blue-600 group-hover:text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>

        {/* Custom Pagination */}
        <div className={`swiper-pagination-${uniqueId}`}></div>
      </div>
    </section>
  );
}
