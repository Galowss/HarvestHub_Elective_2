"use client";

import React from "react";
import { Button } from "../atoms/Button";
import { StatusBadge } from "../molecules/StatusBadge";
import { PriceDisplay } from "../molecules/PriceDisplay";
import type { OrderCardProps } from "@/interfaces/components";
import { formatDate } from "@/lib/dateUtils";

export function OrderCard({ order, userRole = "user", onUpdateStatus, onViewDetails }: OrderCardProps) {
  const canUpdateStatus = userRole === "farmer" && order.status !== "delivered" && order.status !== "cancelled";

  const handleStatusUpdate = (newStatus: string) => {
    if (onUpdateStatus) {
      onUpdateStatus(order.id, newStatus);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Order #{order.id.slice(0, 8)}
          </h3>
          <p className="text-sm text-gray-600">
            {formatDate(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Order Items */}
      <div className="space-y-2 mb-4">
        <h4 className="text-sm font-medium text-gray-700">Items:</h4>
        {order.items.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="text-gray-600">
              {item.productName} x {item.quantity} {item.unit}
            </span>
            <span className="font-medium">₱{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Delivery Address */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-1">Delivery Address:</h4>
        <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
      </div>

      {order.farmerName && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-1">Farmer:</h4>
          <p className="text-sm text-gray-600">{order.farmerName}</p>
        </div>
      )}

      {/* Total */}
      <div className="border-t pt-4 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-base font-semibold text-gray-900">Total:</span>
          <PriceDisplay price={order.totalAmount} size="md" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        {canUpdateStatus && (
          <>
            {order.status === "pending" && (
              <>
                <Button
                  onClick={() => handleStatusUpdate("confirmed")}
                  variant="primary"
                  size="sm"
                >
                  Confirm Order
                </Button>
                <Button
                  onClick={() => handleStatusUpdate("cancelled")}
                  variant="danger"
                  size="sm"
                >
                  Cancel
                </Button>
              </>
            )}
            {order.status === "confirmed" && (
              <Button
                onClick={() => handleStatusUpdate("delivered")}
                variant="primary"
                size="sm"
              >
                Mark as Delivered
              </Button>
            )}
          </>
        )}
        
        {onViewDetails && (
          <Button
            onClick={() => onViewDetails(order.id)}
            variant="outline"
            size="sm"
          >
            View Details
          </Button>
        )}
      </div>
    </div>
  );
}
