export function PagyxLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#0B1120" />
      <path
        d="M14.5 16.5V13C14.5 10 16.9 7.8 19.9 7.8H20.4C23.4 7.8 25.8 10 25.8 13V16.5"
        stroke="#34D399"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M13 16.5H22C26.2 16.5 29 18.8 29 22.3C29 25.8 26.2 28 22 28H17.2V32.5H13V16.5Z"
        fill="#4F46E5"
      />
      <path
        d="M17.2 20.1H21.5C23.5 20.1 24.8 21 24.8 22.3C24.8 23.6 23.5 24.5 21.5 24.5H17.2V20.1Z"
        fill="#0B1120"
      />
    </svg>
  );
}
