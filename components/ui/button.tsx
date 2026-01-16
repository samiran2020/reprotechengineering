import Image from "next/image";

type ButtonProps = {
  text: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  showIcon?: boolean;
};

export default function Button({
  text,
  className = "",
  onClick,
  type = "button",
  showIcon = true,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={` relative
        ${className}
      `}
    >
      <span className="inline relative z-10">{text}</span>

      {showIcon && (
        <div className="relative inline ml-2">
        <span className="button-span">
          <Image
          src="/icons/arrow.svg"
          alt=""
          width={20}
          height={20}
          className="mt-[1px] p-1"
        />
        </span>
        </div>
      )}
    </button>
  );
}
