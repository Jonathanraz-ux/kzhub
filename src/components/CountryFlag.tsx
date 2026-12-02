"use client";
import React from "react";

interface CountryFlagProps {
  country: "tr" | "mg";
  className?: string;
}

/**
 * Renders accurate vector flags for Türkiye and Madagascar
 * so they display consistently across all platforms and browsers.
 */
const CountryFlag: React.FC<CountryFlagProps> = ({
  country,
  className = "w-5 h-3.5",
}) => {
  if (country === "tr") {
    return (
      <svg
        viewBox="0 0 1200 800"
        className={`inline-block shrink-0 rounded-[2px] ring-1 ring-white/20 shadow-sm ${className}`}
        role="img"
        aria-label="Flag of Türkiye"
      >
        <rect width="1200" height="800" fill="#E30A17" />
        {/* Crescent */}
        <circle cx="425" cy="400" r="200" fill="#FFFFFF" />
        <circle cx="475" cy="400" r="160" fill="#E30A17" />
        {/* 5-pointed star pointing left */}
        <polygon
          fill="#FFFFFF"
          points="660,400 841,341 729,495 729,305 841,459"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 900 600"
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-white/20 shadow-sm ${className}`}
      role="img"
      aria-label="Flag of Madagascar"
    >
      <rect x="0" y="0" width="300" height="600" fill="#FFFFFF" />
      <rect x="300" y="0" width="600" height="300" fill="#FC3D32" />
      <rect x="300" y="300" width="600" height="300" fill="#007E3A" />
    </svg>
  );
};

export default CountryFlag;
