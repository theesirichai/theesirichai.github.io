import React from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "w-7 h-7" }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" className="fill-raw-bg" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        fill="none"
        strokeWidth="3"
        className="stroke-raw-border"
      />
      <rect x="12" y="12" width="24" height="12" className="fill-raw-paper" />
      <rect x="40" y="12" width="12" height="12" className="fill-raw-accent" />
      <rect x="24" y="28" width="12" height="24" className="fill-raw-paper" />
      <rect
        x="40"
        y="40"
        width="12"
        height="12"
        strokeWidth="2.5"
        className="fill-raw-surface stroke-raw-paper"
      />
    </svg>
  );
}
