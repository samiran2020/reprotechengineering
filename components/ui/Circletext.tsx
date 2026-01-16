export default function Circletext() {
  return (
    <div className="w-50 h-50 animate-spin-slow">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <path
            id="circlePath"
            d="
              M 100, 100
              m -75, 0
              a 75,75 0 1,1 150,0
              a 75,75 0 1,1 -150,0
            "
          />
        </defs>

        <text fill="#333333" fontSize="14" letterSpacing="3" fontWeight="700">
          <textPath href="#circlePath" startOffset="0%">
            • COMMITMENT FORKLIFT • MANPOWER • CORE STRENGTH •
          </textPath>
        </text>
      </svg>
    </div>
  );
}
