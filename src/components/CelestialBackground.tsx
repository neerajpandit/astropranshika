import React from "react";

interface Props {
  children: React.ReactNode;
  variant?: "hero" | "section" | "dark";
  className?: string;
}

export default function CelestialBackground({
  children,
  variant = "section",
  className = "",
}: Props) {
  const variants = {
    hero: "hero-gradient star-bg",
    section: "mystical-gradient",
    dark: "bg-navy star-bg",
  };

  return (
    <div
      className={`${variants[variant]} ${className} relative overflow-hidden`}
    >
      {children}
    </div>
  );
}
