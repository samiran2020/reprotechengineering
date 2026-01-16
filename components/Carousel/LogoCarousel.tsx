"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Logo from "@/components/ui/Logo";

type Props = {
  logos: string[];
  reverse?: boolean;
};

export default function LogoCarouselRow({ logos, reverse = false }: Props) {
  return (
    <Swiper
      modules={[Autoplay]}
      loop={true}
      slidesPerView={6}        // viewport-এ 5টা
      slidesPerGroup={1}       // ১টা করে move
      spaceBetween={20}
      speed={1500}              // move animation time
      autoplay={{
        delay: 1000,           // কতক্ষণ পরে slide করবে
        disableOnInteraction: false,
        reverseDirection: reverse,
      }}
      breakpoints={{
        320: { slidesPerView: 2 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 5 },
      }}
    //   slidesOffsetBefore={80}   // left padding
    //   slidesOffsetAfter={80}    // right padding
    >
      {logos.map((logo, i) => (
        <SwiperSlide key={i}>
          <Logo src={logo} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
