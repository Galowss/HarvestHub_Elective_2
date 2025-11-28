"use client";

import dynamic from "next/dynamic";
import { Spinner } from "@/components/atoms/Spinner";

// ============= Loading Components =============

/**
 * Default loading component for lazy-loaded modules
 */
export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <Spinner size="lg" />
    </div>
  );
}

/**
 * Card skeleton for loading states
 */
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
      <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  );
}

/**
 * Full page loading skeleton
 */
export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulse">
      <div className="h-16 bg-gray-200 mb-4"></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ============= Lazy Loaded Components =============

/**
 * Lazy load heavy components to reduce initial bundle size
 */

// Organisms
export const LazyProductCard = dynamic(
  () => import("@/components/organisms/ProductCard").then((mod) => ({ default: mod.ProductCard })),
  {
    loading: () => <CardSkeleton />,
    ssr: false, // Disable SSR if component is client-only
  }
);

export const LazyOrderCard = dynamic(
  () => import("@/components/organisms/OrderCard").then((mod) => ({ default: mod.OrderCard })),
  {
    loading: () => <CardSkeleton />,
    ssr: false,
  }
);

export const LazyCartItem = dynamic(
  () => import("@/components/organisms/CartItem").then((mod) => ({ default: mod.CartItem })),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

export const LazyProductForm = dynamic(
  () => import("@/components/organisms/ProductForm").then((mod) => ({ default: mod.ProductForm })),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

// Dialogs and Modals
export const LazyProductDetailsDialog = dynamic(
  () => import("@/app/dashboard/user/ProductDetailsDialog"),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

// Charts and Data Visualizations (if you add them)
export const LazyChart = dynamic(
  () => import("react-chartjs-2").then((mod) => mod.Chart),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

// Rich Text Editor (if needed)
export const LazyRichTextEditor = dynamic(
  () => import("@/components/RichTextEditor"),
  {
    loading: () => <LoadingSpinner />,
    ssr: false,
  }
);

// ============= Code Splitting Helpers =============

/**
 * Lazy load a component with custom loading state
 */
export function lazyLoadComponent<T extends React.ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  options?: {
    loading?: React.ComponentType;
    ssr?: boolean;
  }
) {
  return dynamic(importFunc, {
    loading: options?.loading || LoadingSpinner,
    ssr: options?.ssr ?? true,
  });
}

/**
 * Preload a lazy component
 * Useful for preloading on hover or on route change
 */
export function preloadComponent(
  component: React.ComponentType<any> & { preload?: () => void }
) {
  if (component.preload) {
    component.preload();
  }
}

// ============= Route-based Code Splitting =============

/**
 * Lazy load entire page components
 * Use these in your page files for better code splitting
 */

export const LazyProductsPage = dynamic(
  () => import("@/app/products/page"),
  {
    loading: () => <PageSkeleton />,
    ssr: true, // Enable SSR for SEO
  }
);

export const LazyDashboardPage = dynamic(
  () => import("@/app/dashboard/page"),
  {
    loading: () => <PageSkeleton />,
    ssr: true,
  }
);

export const LazyCartPage = dynamic(
  () => import("@/app/dashboard/user/cart/page"),
  {
    loading: () => <PageSkeleton />,
    ssr: false, // Cart is user-specific, no need for SSR
  }
);

// ============= Image Lazy Loading =============

/**
 * Lazy load images using Next.js Image component
 * Already optimized by Next.js, but you can add custom loading
 */
export const LazyImage = dynamic(
  () => import("next/image"),
  {
    loading: () => (
      <div className="bg-gray-200 animate-pulse w-full h-full"></div>
    ),
    ssr: false,
  }
);

// ============= Intersection Observer Lazy Loading =============

/**
 * Lazy load components when they enter viewport
 * Good for long pages with many components
 */
export function LazyOnViewport({ children }: { children: React.ReactNode }) {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible ? children : <div className="h-64 bg-gray-100"></div>}
    </div>
  );
}

// ============= Usage Examples =============

/**
 * Example 1: Lazy load a component
 * 
 * import { LazyProductCard } from "@/lib/lazyLoading";
 * 
 * <LazyProductCard product={product} />
 */

/**
 * Example 2: Lazy load with custom loading
 * 
 * const MyComponent = lazyLoadComponent(
 *   () => import("./MyComponent"),
 *   { loading: () => <div>Loading...</div> }
 * );
 */

/**
 * Example 3: Preload on hover
 * 
 * <Link
 *   href="/products"
 *   onMouseEnter={() => preloadComponent(LazyProductsPage)}
 * >
 *   Products
 * </Link>
 */

/**
 * Example 4: Lazy load when in viewport
 * 
 * <LazyOnViewport>
 *   <ExpensiveComponent />
 * </LazyOnViewport>
 */

import React from "react";
