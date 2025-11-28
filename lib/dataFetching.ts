// Data Fetching Utilities for Next.js App Router
// Supports SSR, SSG, and ISR strategies

import { cache } from "react";

// ============= Server-Side Data Fetching =============

/**
 * Fetch data on the server with caching
 * Use React's cache() to deduplicate requests during SSR
 */
export const fetchServerData = cache(async <T>(
  url: string,
  options?: RequestInit
): Promise<T> => {
  const response = await fetch(url, {
    ...options,
    // Enable ISR with revalidation
    next: { 
      revalidate: 60, // Revalidate every 60 seconds
      tags: options?.next?.tags || []
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }

  return response.json();
});

/**
 * Fetch data with no caching (always fresh)
 * Good for user-specific or real-time data
 */
export async function fetchDynamicData<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: "no-store", // Don't cache, always fetch fresh
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch static data at build time
 * Use for content that rarely changes
 */
export async function fetchStaticData<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: "force-cache", // Cache forever (until rebuild)
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch data with ISR (Incremental Static Regeneration)
 * Revalidates at specified interval
 */
export async function fetchISRData<T>(
  url: string,
  revalidateSeconds: number = 3600, // Default 1 hour
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    next: { 
      revalidate: revalidateSeconds,
      tags: options?.next?.tags || []
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }

  return response.json();
}

// ============= Revalidation Functions =============

/**
 * Revalidate data by tag (for on-demand revalidation)
 * Use in Server Actions or Route Handlers
 */
export async function revalidateByTag(tag: string) {
  const { revalidateTag } = await import("next/cache");
  revalidateTag(tag);
}

/**
 * Revalidate data by path (for on-demand revalidation)
 * Use in Server Actions or Route Handlers
 */
export async function revalidateByPath(path: string) {
  const { revalidatePath } = await import("next/cache");
  revalidatePath(path);
}

// ============= Data Fetching Strategies =============

export const DataFetchingStrategy = {
  /**
   * SSG - Static Site Generation
   * Best for: Marketing pages, blog posts, documentation
   * - Fastest performance
   * - Built at compile time
   * - Same for all users
   */
  SSG: {
    cache: "force-cache" as RequestCache,
    revalidate: false,
  },

  /**
   * ISR - Incremental Static Regeneration
   * Best for: Product listings, news feeds, content that updates periodically
   * - Fast performance
   * - Updates in background
   * - Same for all users until revalidated
   */
  ISR: (seconds: number = 3600) => ({
    next: { revalidate: seconds },
  }),

  /**
   * SSR - Server-Side Rendering
   * Best for: User dashboards, personalized content
   * - Always fresh data
   * - Different for each user
   * - Slower than SSG/ISR
   */
  SSR: {
    cache: "no-store" as RequestCache,
  },

  /**
   * CSR - Client-Side Rendering
   * Best for: Interactive features, real-time updates
   * - Data fetched in browser
   * - Good for authenticated routes
   * - Use with SWR or React Query
   */
  CSR: {
    // Handled by client-side hooks (useQuery, useSWR, etc.)
  },
};

// ============= Examples =============

/**
 * Example: Fetch products with ISR (revalidate every 5 minutes)
 */
export async function getProducts() {
  return fetchISRData(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/products`,
    300, // 5 minutes
    { next: { tags: ["products"] } }
  );
}

/**
 * Example: Fetch user-specific orders with SSR (always fresh)
 */
export async function getUserOrders(userId: string) {
  return fetchDynamicData(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/orders/user/${userId}`
  );
}

/**
 * Example: Fetch static content
 */
export async function getStaticContent() {
  return fetchStaticData(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/content`
  );
}

// ============= Type Definitions =============

export type FetchStrategy = "SSG" | "ISR" | "SSR" | "CSR";

export interface FetchOptions {
  strategy: FetchStrategy;
  revalidate?: number;
  tags?: string[];
}

/**
 * Generic fetch function with strategy selection
 */
export async function fetchWithStrategy<T>(
  url: string,
  options: FetchOptions
): Promise<T> {
  const { strategy, revalidate = 3600, tags = [] } = options;

  switch (strategy) {
    case "SSG":
      return fetchStaticData<T>(url);
    
    case "ISR":
      return fetchISRData<T>(url, revalidate, { next: { tags } });
    
    case "SSR":
      return fetchDynamicData<T>(url);
    
    case "CSR":
      // Client-side fetching should use hooks
      throw new Error("CSR strategy should use client-side hooks");
    
    default:
      return fetchISRData<T>(url, revalidate, { next: { tags } });
  }
}
