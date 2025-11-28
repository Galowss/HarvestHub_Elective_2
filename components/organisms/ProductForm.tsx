"use client";

import React, { useState } from "react";
import { Button } from "../atoms/Button";
import { FormField } from "../molecules/FormField";
import { SelectField } from "../molecules/SelectField";
import { TextArea } from "../atoms/TextArea";
import type { ProductFormProps } from "@/interfaces/components";
import { PRODUCT_CATEGORIES, PRODUCT_UNITS } from "@/constants";

export function ProductForm({ product, onSubmit, onCancel, isLoading }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price.toString() || "",
    unit: product?.unit || "",
    category: product?.category || "",
    stock: product?.stock.toString() || "",
    imageUrl: product?.imageUrl || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Product name is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = "Valid price is required";
    if (!formData.unit) newErrors.unit = "Unit is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.stock || Number(formData.stock) < 0) newErrors.stock = "Valid stock is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField
        label="Product Name"
        name="name"
        type="text"
        placeholder="e.g., Fresh Tomatoes"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
      />

      <TextArea
        label="Description"
        name="description"
        placeholder="Describe your product..."
        value={formData.description}
        onChange={handleChange}
        error={errors.description}
        required
        rows={4}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Price"
          name="price"
          type="number"
          placeholder="0.00"
          value={formData.price}
          onChange={handleChange}
          error={errors.price}
          required
        />

        <SelectField
          label="Unit"
          name="unit"
          options={PRODUCT_UNITS.map((unit) => ({ value: unit, label: unit }))}
          value={formData.unit}
          onChange={handleChange}
          error={errors.unit}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField
          label="Category"
          name="category"
          options={PRODUCT_CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
          value={formData.category}
          onChange={handleChange}
          error={errors.category}
          required
        />

        <FormField
          label="Stock"
          name="stock"
          type="number"
          placeholder="0"
          value={formData.stock}
          onChange={handleChange}
          error={errors.stock}
          required
        />
      </div>

      <FormField
        label="Image URL (Optional)"
        name="imageUrl"
        type="url"
        placeholder="https://example.com/image.jpg"
        value={formData.imageUrl}
        onChange={handleChange}
        helperText="Provide a URL to an image of your product"
      />

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="flex-1"
          isLoading={isLoading}
        >
          {product ? "Update Product" : "Create Product"}
        </Button>
        
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            size="lg"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
