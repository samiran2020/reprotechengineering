"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

type HeroCarouselProps = {
  images: string[];
};

export default function HeroCarousel({ images }: HeroCarouselProps) {
  return (
    <div className="relative w-full h-full">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop
        navigation={{
          prevEl: ".hero-prev",
          nextEl: ".hero-next",
        }}
        className="w-full h-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image src={img} alt={`Slide ${index + 1}`} width={1000} height={600} style={{ width: "100%", height: "auto", }} priority={index === 0} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation buttons */}
      <button className="hero-prev absolute bottom-15 left-20 z-20
        w-10 h-10 rounded-full  hover:bg-[#F58120] border-1 border-white
        flex items-center justify-center shadow">
        <Image src="/icons/prev.svg" alt="Image not found" width={20} height={20}/>
      </button>

      <button className="hero-next absolute bottom-15 left-33 z-20
        w-10 h-10 rounded-full  hover:bg-[#F58120] border-1 border-white
        flex items-center justify-center shadow">
        <Image src="/icons/next.svg" alt="Image not found" width={20} height={20}/>
      </button>
    </div>
  );
}
