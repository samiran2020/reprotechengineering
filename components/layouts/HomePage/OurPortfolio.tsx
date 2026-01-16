"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/button";
import PortfolioCard from "@/components/ui/PortfolioCard";

export default function OurPortfolio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // ✅ 5 PRODUCTS
  const products = [
    {
      title: "Godrej UNO series Diesel Forklift",
      image: "/images/p1.jpg",
      tag: "Diesel Forklift",
    },
    {
      title: "Godrej Li-Ion Forklift 2.0 / 3.0 tonne",
      image: "/images/p1.jpg",
      tag: "Electric Forklift",
    },
    {
      title: "Godrej Articulated Forklift",
      image: "/images/p1.jpg",
      tag: "Articulated Forklift",
    },
    {
      title: "Godrej Reach Truck",
      image: "/images/p1.jpg",
      tag: "Reach Truck",
    },
    {
      title: "Godrej Pallet Truck",
      image: "/images/p1.jpg",
      tag: "Pallet Truck",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !trackRef.current) return;

      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight;
      const scrollY = window.scrollY;

      // progress 0 → 1
      const progress =
        (scrollY - sectionTop) /
        (sectionHeight - window.innerHeight);

      const clamped = Math.max(0, Math.min(1, progress));

      const maxTranslate =
        trackRef.current.scrollWidth - window.innerWidth;

      const SPEED = 0.7; // 👈 control scroll speed

      trackRef.current.style.transform = `translateX(-${
        clamped * maxTranslate * SPEED
      }px)`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-white">
      <div className="portfolio-section">

        {/* ================= TOP CONTENT ================= */}
        <div className="c-container">
          <div className="grid grid-cols-12 pt-6 pb-12">
            <div className="col-span-6">
              <h2 className="header-font font-bold leading-[1.1]">
                Our Product Portfolio
              </h2>
              <p className="common-font leading-[1.1] -tracking-2 mt-4">
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.
              </p>
            </div>

            <div className="col-span-6 flex items-end">
              <Button
                text="Contact us"
                className="common-btn-one ml-auto"
              />
            </div>
          </div>
        </div>

        {/* ================= HORIZONTAL SCROLL ================= */}
        <div className="relative h-[400vh]">
          <div className="sticky top-40 overflow-hidden flex items-center">
            
            {/* TRACK */}
            <div
              ref={trackRef}
              className="
                flex 
                gap-[25px] 
                px-24 
                pr-[360px] 
                will-change-transform
              "
            >
              {products.map((item, index) => (
                <PortfolioCard
                  key={index}
                  title={item.title}
                  image={item.image}
                  tag={item.tag}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
