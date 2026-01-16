import Image from "next/image";

type LogoProps = {
  image: string;
  comingSoon?: boolean;
};

export default function CompanyLogo({ image, comingSoon }: LogoProps) {
  return (
    <div className="group relative flex items-center justify-center h-40 overflow-hidden border-b border-[#dfdfdf] border-r company-logo-section">
      
      {!comingSoon ? (
        <Image
          src={image}
          alt="Company logo"
          width={200}
          height={100}
          className="transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <span className="text-white text-[20px]">
          Coming More...
        </span>
      )}
    </div>
  );
}
