"use client";

import { useEffect, useRef } from "react";

export default function ScrollParallaxText() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current || !topRef.current || !bottomRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // scroll progress (0 → 1)
      const progress = Math.min(
        Math.max(1 - rect.top / windowHeight, 0),
        1
      );

      const move = progress * 200; // control distance

      // opposite directions
      topRef.current.style.transform = `translateX(${move}px)`;
      bottomRef.current.style.transform = `translateX(${-move}px)`;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[50vh] flex items-center overflow-hidden"
    >
      <div className="w-full space-y-10">

        {/* Top line */}
        <div
          ref={topRef}
          className="text-6xl font-bold whitespace-nowrap transition-transform duration-75"
        >
          Forklifts  .  Manpower  .  CORE STRENGTH  .  COMMITMENT .  
        </div>

        {/* Bottom line */}
        <div
          ref={bottomRef}
          className="text-6xl font-bold whitespace-nowrap text-right transition-transform duration-75"
        >
          Forklifts  .  Manpower  .  CORE STRENGTH  .  COMMITMENT . 
        </div>

      </div>
    </section>
  );
}
