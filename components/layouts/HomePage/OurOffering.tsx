import "./HomePage.css";
import ServiceCard from "@/components/ui/ServicesCard";
import Image from "next/image";
export default function OurOffering() {
const services = [
  {
    title: "Forklifts Rental Services",
    image: "/images/services1.png",
    link: "/services/rental",
  },
  {
    title: "Buy & Sell Forklift",
    image: "/images/services2.png",
    link: "/services/buy-sell",
  },
];
  return (
    <section className="relative">
        <div className="relative c-container ouroffering-section">
            <Image src="/images/v-dots.svg" alt="Image not found" width={100} height={500} className="absolute -bottom-20 left-0"/>
            <div className="offering-top border-b border-[#DFDFDF] pt-12 pb-7">
                <h2 className="header-font font-bold leading-[1.1]">Our Offerings</h2>
                <p className="common-font leading-[1.1] -tracking-2 mt-4 w-1/2">We offer a complete range of forklifts designed for strength, safety, and efficiency. Our solutions support smooth material handling across warehouses and industrial sites. Built to perform reliably in demanding work environments.</p>
            </div>
            {/* card area */}
            <div className="our-offering-bottom relative pt-12 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((item, index) => (
                    <ServiceCard
                        key={index}
                        title={item.title}
                        image={item.image}
                        link={item.link}
                    />
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
