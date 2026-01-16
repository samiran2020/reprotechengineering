import Image from "next/image";
import Button from "./button";

type PortfolioCardProps = {
  title: string;
  image: string;
  tag?: string;
};

export default function PortfolioCard({
  title,
  image,
  tag,
}: PortfolioCardProps) {
  return (
    <div className="group relative w-[420px] h-[520px] overflow-hidden rounded-2xl">
      
      {/* Image */}
      <Image src={image} alt={title} fill className="object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* CONTENT WRAPPER (push logic happens here) */}
      <div className="absolute bottom-6 left-6 right-6 text-white">
        
        <div className="space-y-3">

          {tag && (
            <span className="common-font2 text-white block leading-[1.1] mb-0">
              {tag}
            </span>
          )}

          <h3 className="header-font3 font-semibold text-white leading-[1.1] mb-5">
            {title}
          </h3>

          {/* Button wrapper (hidden initially) */}
          <div
            className="
              overflow-hidden
              max-h-0
              opacity-0
              transition-all duration-500
              group-hover:max-h-20
              group-hover:opacity-100
            "
          >
            <Button text="Enquery Now" className="common-btn-two"/>
          </div>

        </div>
      </div>
    </div>
  );
}
