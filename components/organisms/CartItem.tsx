"use client";

import React from "react";
import Image from "next/image";
import { Button } from "../atoms/Button";
import { PriceDisplay } from "../molecules/PriceDisplay";
import { QuantitySelector } from "../molecules/QuantitySelector";
import type { CartItemProps } from "@/interfaces/components";

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const handleQuantityChange = (newQuantity: number) => {
    onUpdateQuantity(item.product.id, newQuantity);
  };

  const handleRemove = () => {
    onRemove(item.product.id);
  };

  const subtotal = item.product.price * item.quantity;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex gap-4">
        {/* Product Image */}
        <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden relative">
          {item.product.imageUrl ? (
            <Image
              src={item.product.imageUrl}
              alt={item.product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            {item.product.name}
          </h3>
          <PriceDisplay price={item.product.price} unit={item.product.unit} size="sm" />
          
          <div className="mt-3 flex items-center justify-between">
            <QuantitySelector
              value={item.quantity}
              onChange={handleQuantityChange}
            />
            
            <Button
              onClick={handleRemove}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              Remove
            </Button>
          </div>
        </div>

        {/* Subtotal */}
        <div className="flex-shrink-0 text-right">
          <div className="text-sm text-gray-600 mb-1">Subtotal</div>
          <PriceDisplay price={subtotal} size="md" />
        </div>
      </div>
    </div>
  );
}
