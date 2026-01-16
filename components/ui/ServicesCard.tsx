import Image from "next/image";
import Button from "./button";

type ServiceCardProps = {
  title: string;
  image: string;
  link?: string;
};

export default function ServiceCard({
  title,
  image,
  link = "#",
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl h-162.5">
      
      {/* Image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(360deg,_#000000_0%,_rgba(0,0,0,0)_100%)]" />

      {/* Content */}
      <div className="absolute bottom-7 left-6 right-6 text-white">
        <h3 className="header-font2 font-bold leading-[1.1] w-1/2">
          {title}
        </h3>
        <div className="absolute right-0 bottom-0">
            <Button text="Read more" className="common-btn-two" />
        </div>
      </div>
    </div>
  );
}
