import "./HomePage.css";
import Image from "next/image";
import Button from "@/components/ui/button";
import Circletext from "@/components/ui/Circletext";
export default function AboutSection() {
  return (
    <section className="relative">
    <Image src="/images/v-dots.svg" alt="Image not found" width={100} height={500} className="absolute top-0 right-0"/>
      <div className="c-container grid grid-cols-1 lg:grid-cols-12 items-center gap-10 about-section relative">
        
        {/* LEFT – 7 columns */}
        <div className="lg:col-span-7 relative">
            <div className="pt-20 pb-20">
                <Image src="/images/h-dots.svg" alt="Image not found" width={300} height={80} className="absolute top-0 left-0"/>
                <Image src="/images/h-dots.svg" alt="Image not found" width={350} height={100} className="absolute bottom-0 right-40"/>
                <Image src="/images/about-company-2.png" alt="image not found" width={800} height={800} style={{ width: "100%", height: "auto" }}/>
            </div>
        </div>

        {/* RIGHT – 5 columns */}
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="about-data absolute -left-25 top-1/2 -translate-y-1/2">
                <label className="dark common-font2 font-semibold">Who we are</label>
                <h2 className="header-font font-bold leading-[1.1]">About <br/>Company</h2>
                <p className="common-font leading-[1.1] -tracking-2 mt-4">Since the inception in 2008, Reprotech Engineering has grown from a spare part stock point and service provider to a Full Line Authorized Dealer of Godrej Material Handling Division for Kutch district in Gujarat. Our establishment comprises of an office, workshop with 15 expirenced technician,2 sales person and warehouses, in and around Gandhidham. It is equipped with infrastructure including Equipment and spares inventory to provide maximum uptime to our customers.</p>
                <p className="common-font leading-[1.1] -tracking-2 mt-4">We have a very good customer based and good relation with customer in kutch district and our product Material Handling Equipment is comissioned lmost in all small, medium & large industries.</p>
                <div className="mt-7 text-right">
                    <Button text="Contact us" className="common-btn-one mr-0 ml-auto"/>
                </div>
                <div className="absolute right-5 -bottom-80 spin-animation">
                <Circletext/>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
