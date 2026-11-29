"use client";

import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard, Autoplay } from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageSlider({ images }: { images: string[] }) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <>
      <Swiper
        modules={[Navigation, Keyboard, Autoplay]}
        className=""
        effect="fade"
        slidesPerView={1}
        loop
        speed={700}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          reverseDirection: true,
        }}
        keyboard={{
          enabled: true,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={image}>
            <img src={image} alt={`Coffee image ${index + 1}`} className="h-170 min-h-0 w-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Previous Button */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        className="absolute top-1/2 left-4 z-10 flex size-10 -translate-x-3 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 hover:bg-white/50"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        className="absolute top-1/2 right-4 z-10 flex size-10 translate-x-3 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 hover:bg-white/50"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>
    </>
  );
}
