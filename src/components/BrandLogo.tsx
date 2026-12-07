import React from "react";

export function BrandLogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="#1C1B19" />
      <path
        d="M17 19H26V35C26 39.4 28.8 42 32.5 42C36.2 42 39 39.4 39 35V28H48V46H39.5L39.2 42.8C37.2 45.2 34.1 46.8 30.2 46.8C22.4 46.8 17 41.6 17 33.8V19Z"
        fill="#F6F3EC"
      />
      <circle cx="43.5" cy="19.5" r="5.5" fill="#C65D3B" />
    </svg>
  );
}
