import "./HomePage.css";
import CompanyLogo from "@/components/ui/CompanyLogo";
import Image from "next/image";
export default function CompanyProvided() {
const logos = [
  "/images/patanjali.png",
  "/images/patanjali.png",
  "/images/patanjali.png",
  "/images/patanjali.png",
  "/images/patanjali.png",
  "/images/patanjali.png",
  "/images/patanjali.png",
];
  return (
    <section className="relative">
        <div className="company-top">
            <div className="text-center w-[600px] mx-auto">
                <h2 className="header-font font-bold leading-[1.1]">Companies We Provide Rental Forklifts</h2>
                <p className="common-font leading-[1.1] -tracking-2 mt-6 mb-12"><b>REPROTECH</b> is providing Equipment in rent like Diesel/Battery operated (lithium ion) Forklifts and any Equipment on need base.</p>
            </div>
        </div>
        <div className="company-bottom relative bg-[#131313]">
            <div className="max-w-[1350px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-0">
                
                {logos.map((logo, index) => (
                <CompanyLogo key={index} image={logo} />
                ))}

                {/* 8th – Coming Soon */}
                <CompanyLogo image="" comingSoon />

            </div>
        </div>
        
    </section>
  );
}
