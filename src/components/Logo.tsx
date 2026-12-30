import React from "react";
import { siteConfig } from "@/data/site";

interface LogoProps {
  variant?: "dark" | "light";
  showText?: boolean;
  className?: string;
}

/**
 * Geometric knit-stitch "S" monogram for SOFTEX Sweater Industries (Pvt.) Ltd.
 */
export function Logo({
  variant = "dark",
  showText = true,
  className = "",
}: LogoProps) {
  const isLight = variant === "light";
  const tileBg = isLight ? "#FAFAF8" : "#1E1E1C";
  const primaryStroke = isLight ? "#1E1E1C" : "#FAFAF8";
  const accentStroke = isLight ? "#8C6A4A" : "#C9A178";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8.5 w-8.5 shrink-0"
      >
        <rect width="36" height="36" rx="4" fill={tileBg} />
        {/* Stylized continuous thread "S" mark */}
        <path
          d="M23.5 11.5H15.5C13.2909 11.5 11.5 13.067 11.5 15C11.5 16.933 13.2909 18 15.5 18H20.5C22.7091 18 24.5 19.067 24.5 21C24.5 22.933 22.7091 24.5 20.5 24.5H12.5"
          stroke={primaryStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle stitch accents */}
        <circle cx="24.5" cy="11.5" r="1.6" fill={accentStroke} />
        <circle cx="11.5" cy="24.5" r="1.6" fill={accentStroke} />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-semibold tracking-[0.18em] ${
              isLight ? "text-background" : "text-foreground"
            }`}
          >
            {siteConfig.name}
          </span>
          <span
            className={`mt-0.5 text-[9.5px] uppercase tracking-[0.14em] ${
              isLight ? "text-background/60" : "text-muted"
            }`}
          >
            Sweater Industries
          </span>
        </span>
      )}
    </span>
  );
}
