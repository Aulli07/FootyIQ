type FootballLogoProps = {
  className?: string;
};

export default function FootballLogo({ className = "h-7 w-7" }: FootballLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M16 9.2l5.3 3.9-2 6.2h-6.6l-2-6.2L16 9.2z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M16 9.2V4.7M21.3 13.1l4.9-1.5M19.3 19.3l3.1 4.3M12.7 19.3l-3.1 4.3M10.7 13.1l-4.9-1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 23.6l-2.9 2.1M20.8 23.6l2.9 2.1M6 11.6l-2.1-3M26 11.6l2.1-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
