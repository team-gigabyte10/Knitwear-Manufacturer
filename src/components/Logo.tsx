import React from "react";
import { siteConfig } from "@/data/site";

interface LogoProps {
  variant?: "dark" | "light";
  showText?: boolean;
  className?: string;
}

/**
 * Option A: Interlocked Knit Stitch "L" brand mark for LOOMLINE.
 * - variant="dark": dark icon on light backgrounds (header)
 * - variant="light": light icon on dark backgrounds (footer)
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
        {/* Primary knit thread forming an architectural "L" */}
        <path
          d="M11.5 9.5V23.5C11.5 25.1569 12.8431 26.5 14.5 26.5H24.5"
          stroke={primaryStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Interlocked V-stitch knit loop */}
        <path
          d="M17.5 11.5L21 19.5L24.5 11.5"
          stroke={accentStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle cross-loop thread bar completing the interlock */}
        <circle cx="21" cy="22" r="1.25" fill={accentStroke} />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-semibold tracking-[0.15em] ${
              isLight ? "text-background" : "text-foreground"
            }`}
          >
            {siteConfig.name}
          </span>
          <span
            className={`mt-0.5 text-[10px] uppercase tracking-[0.16em] ${
              isLight ? "text-background/60" : "text-muted"
            }`}
          >
            OEM · ODM Knitwear
          </span>
        </span>
      )}
    </span>
  );
}
