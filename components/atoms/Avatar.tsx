import React from "react";
import { cn } from "@/lib/utils";
import type { AvatarProps } from "@/interfaces/components";
import Image from "next/image";

export function Avatar({ src, alt, size = "md", fallback }: AvatarProps) {
  const sizeStyles = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-base",
    xl: "w-24 h-24 text-xl",
  };

  const getFallbackText = () => {
    if (fallback) return fallback;
    return alt.charAt(0).toUpperCase();
  };

  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden bg-gray-200 flex items-center justify-center font-semibold text-gray-600",
        sizeStyles[size]
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      ) : (
        <span>{getFallbackText()}</span>
      )}
    </div>
  );
}
