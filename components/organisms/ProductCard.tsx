"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "../atoms/Button";
import { Badge } from "../atoms/Badge";
import { PriceDisplay } from "../molecules/PriceDisplay";
import { QuantitySelector } from "../molecules/QuantitySelector";
import type { ProductCardProps } from "@/interfaces/components";

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    if (onAddToCart) {
      setIsAdding(true);
      try {
        await onAddToCart(product.id, quantity);
        setQuantity(1); // Reset quantity after adding
      } finally {
        setIsAdding(false);
      }
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      {/* Product Image */}
      <div className="relative h-48 bg-gray-100">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="info" size="sm">{product.category}</Badge>
        </div>
        
        {/* Out of Stock Badge */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="error" size="lg">Out of Stock</Badge>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
          {product.name}
        </h3>
        
        {product.farmerName && (
          <p className="text-sm text-gray-600 mb-2">by {product.farmerName}</p>
        )}
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <PriceDisplay price={product.price} unit={product.unit} size="md" />
          <span className="text-sm text-gray-500">
            Stock: {product.stock}
          </span>
        </div>

        {/* Actions */}
        {!isOutOfStock && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Quantity:</span>
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                max={product.stock}
              />
            </div>
            
            <div className="flex gap-2">
              {onAddToCart && (
                <Button
                  onClick={handleAddToCart}
                  variant="primary"
                  size="md"
                  className="flex-1"
                  isLoading={isAdding}
                  leftIcon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                >
                  Add to Cart
                </Button>
              )}
              
              {onViewDetails && (
                <Button
                  onClick={() => onViewDetails(product.id)}
                  variant="outline"
                  size="md"
                >
                  Details
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
