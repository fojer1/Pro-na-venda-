interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-7 h-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="#0B1D3A"
        stroke="#D4AF37"
        strokeWidth="1.5"
      />
      <path
        d="M11 24.5V11.5H18.5C21.8137 11.5 24 13.45 24 16.25C24 19.05 21.8137 21 18.5 21H14.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 21L24.5 25"
        stroke="#D4AF37"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
