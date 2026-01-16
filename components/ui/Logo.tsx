import Image from "next/image";

type LogoProps = {
  src: string;
};

export default function Logo({ src }: LogoProps) {
  return (
    <div className="flex items-center justify-center h-35 bg-[#F8F6F6] mb-5">
      <Image
        src={src}
        alt="Logo"
        width={200}
        height={100}
        className="object-contain transition"
      />
    </div>
  );
}
