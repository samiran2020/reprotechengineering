import "./HomePage.css";
import Image from "next/image";
import Button from "@/components/ui/button";
import HeroCarousel from "@/components/Carousel/HomeCarousel";
export default function HeroSection() {
    const heroImages = [
    "/images/carousel.png",
    "/images/carousel.png",
    "/images/carousel.png",
  ];

  return (
    <section className="relative h-screen bg-[linear-gradient(180deg,#DDDDDD_0%,#FFFFFF_100%)]">
    
  {/* Main container */}
  <div className="c-container grid grid-cols-12 items-center">
    
            {/* LEFT CONTENT (inside container) */}
            <div className="col-span-5 pr-10">
                <div className="flex justify-center flex-col h-screen">
                    <label className="dark common-font2 font-semibold">Material handling authorized dealer</label>
                    <h1 className="header-font font-bold leading-[1.1]"><span className="orange">Raising</span> Your<br/>Business <span className="orange">Ambitions</span>.</h1>
                    <p className="common-font leading-[1.1] -tracking-2 max-w-8/10 mt-2.5">Since the inception in 2008, Reprotech Engineering has grown from a spare part stock point and service provider to a Full Line Authorized Dealer of Godrej Material Handling Division for Kutch district in Gujarat.</p>
                    <div className="mt-7">
                        <Button text="Explore Products" className="common-btn-one"/>
                    </div>
                    <div className="authorrize">
                        <div className="authorize-child flex items-center justify-center gap-0">
                            <div>
                                <Image src="/images/pointer.svg" alt="Image not found" width={65} height={20}/>
                            </div>
                            <div className="w-42.5 text-center flex justify-center">
                                <p className="common-font leading-[1.1] -tracking-2 max-w-8/10 mt-2.5">Authorized dealer :</p>
                            </div>
                            <div>
                                <Image src="/images/goodraj.svg" alt="Image not found" width={120} height={70}/>
                            </div>
                        </div>
                    </div>


                </div>
            </div>

            {/* RIGHT IMAGE HOLDER (placeholder column) */}
            <div className="col-span-7"></div>
        </div>

        {/* RIGHT IMAGE – breaks container */}
        <div className="absolute top-0 right-0 h-full right-hero rounded-bl-[100px] overflow-hidden">
            <HeroCarousel images={heroImages} />
        </div>
        <div className="bouncing-aarrow absolute right-52 bottom-0 z-20">
            <div className="animation bounce">
                <Image src="/icons/down-arrow.svg" alt="Image not found" width={10} height={70}/>
            </div>
        </div>

    </section>
  );
}
