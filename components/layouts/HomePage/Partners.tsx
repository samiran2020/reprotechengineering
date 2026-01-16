import LogoCarouselRow from "@/components/Carousel/LogoCarousel";
import "./HomePage.css";

const logosTop = [
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
  "/images/adani.png",
];

const logosBottom = [
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
  "/images/iffco.png",
];

export default function LogoSection() {
  return (
    <section className="pt-25 space-y-10 overflow-hidden">
      <div className="partner-top">
        <div className="c-container">
          <div className="text-center">
            <h2 className="header-font font-bold leading-[1.1]">Our Valuable Clients</h2>
          </div>
        </div>
      </div>
      <div className="relative partners-bottom pt-3">
        <LogoCarouselRow logos={logosTop} />
        <LogoCarouselRow logos={logosBottom} reverse />
      </div>
    </section>
  );
}
