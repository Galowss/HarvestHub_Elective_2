import React from "react";
import { cn } from "@/lib/utils";
import type { PriceDisplayProps } from "@/interfaces/components";

export function PriceDisplay({ price, currency = "₱", unit, size = "md" }: PriceDisplayProps) {
  const sizeStyles = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  };

  return (
    <div className={cn("font-semibold text-green-600", sizeStyles[size])}>
      {currency}{price.toFixed(2)}
      {unit && <span className="text-gray-600 text-sm ml-1">/ {unit}</span>}
    </div>
  );
}
