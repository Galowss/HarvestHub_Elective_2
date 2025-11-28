import React from "react";
import { Badge } from "../atoms/Badge";
import type { StatusBadgeProps } from "@/interfaces/components";

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    pending: { variant: "warning" as const, label: "Pending" },
    confirmed: { variant: "info" as const, label: "Confirmed" },
    delivered: { variant: "success" as const, label: "Delivered" },
    cancelled: { variant: "error" as const, label: "Cancelled" },
  };

  const config = statusConfig[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
