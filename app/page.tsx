import HeroSection from "@/components/layouts/HomePage/HeroSection";
import AboutSection from "@/components/layouts/HomePage/AboutSection";
import OurOffering from "@/components/layouts/HomePage/OurOffering";
import CompanyProvided from "@/components/layouts/HomePage/CompanyProvided";
import OurPortfolio from "@/components/layouts/HomePage/OurPortfolio";
import Partners from "@/components/layouts/HomePage/Partners";
import CoreStenght from "@/components/layouts/HomePage/CoreStenght";
import Faq from "@/components/layouts/HomePage/Faq";
import ScrollParallaxText from "@/components/layouts/HomePage/ScrollParalalText";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection/>
      <OurOffering/>
      <CompanyProvided/>
      <OurPortfolio/>
      <Partners/>
      <CoreStenght/>
      <Faq/>
      <ScrollParallaxText/>
    </>
  );
}
