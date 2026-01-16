type FAQItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
};

export default function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: FAQItemProps) {
  return (
    <div className="border-b border-[#DFDFDF] py-6">
      
      {/* Question */}
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between text-left"
      >
        <h3 className="text-[25px] font-bold text-[#333333]">{question}</h3>

        {/* + / - icon */}
        <span
          className="
            relative w-3 h-3 flex items-center justify-center
            text-xl font-medium
          "
        >
          {/* Horizontal line */}
          <span
            className="
              absolute w-full h-[2px] bg-black
              transition-opacity duration-200
            "
          />

          {/* Vertical line */}
          <span
            className={`
              absolute w-[2px] h-full bg-black
              transition-all duration-200
              ${isOpen ? "opacity-0 scale-y-0" : "opacity-100 scale-y-100"}
            `}
          />
        </span>
      </button>

      {/* Answer */}
      <div
        className={`
          grid transition-all duration-300
          ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
        `}
      >
        <div className="overflow-hidden common-font">
          {answer}
        </div>
      </div>
    </div>
  );
}
