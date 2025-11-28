import type { Metadata } from "next";

// ============= SEO Configuration =============

export const siteConfig = {
  name: "HarvestHub",
  title: "HarvestHub - Connecting Farmers and Buyers Seamlessly",
  description: "Connect with local farmers, buy fresh produce directly, and support sustainable agriculture. HarvestHub brings farm-fresh products to your doorstep.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://harvesthub.com",
  ogImage: "/og-image.jpg",
  keywords: [
    "farm fresh produce",
    "local farmers",
    "organic vegetables",
    "farm to table",
    "sustainable agriculture",
    "buy directly from farmers",
    "fresh fruits",
    "agricultural marketplace",
  ],
  author: "HarvestHub Team",
  creator: "HarvestHub",
  publisher: "HarvestHub",
  locale: "en_US",
  type: "website",
};

// ============= Base Metadata =============

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@harvesthub",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// ============= Page-Specific Metadata Generators =============

/**
 * Generate metadata for product pages
 */
export function generateProductMetadata(product: {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
}): Metadata {
  return {
    title: product.name,
    description: product.description,
    keywords: [...siteConfig.keywords, product.category, product.name],
    openGraph: {
      title: product.name,
      description: product.description,
      type: "website",
      images: [
        {
          url: product.imageUrl || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.imageUrl || siteConfig.ogImage],
    },
  };
}

/**
 * Generate metadata for farmer profile pages
 */
export function generateFarmerMetadata(farmer: {
  name: string;
  description?: string;
  avatar?: string;
  location?: string;
}): Metadata {
  const description = farmer.description || `Connect with ${farmer.name}, a local farmer on HarvestHub`;
  
  return {
    title: `${farmer.name} - Farmer Profile`,
    description,
    openGraph: {
      title: farmer.name,
      description,
      type: "profile",
      images: [
        {
          url: farmer.avatar || siteConfig.ogImage,
          width: 400,
          height: 400,
          alt: farmer.name,
        },
      ],
    },
  };
}

/**
 * Generate metadata for category pages
 */
export function generateCategoryMetadata(category: string): Metadata {
  return {
    title: `${category} - Browse Products`,
    description: `Discover fresh ${category.toLowerCase()} from local farmers. Shop farm-fresh produce on HarvestHub.`,
    keywords: [...siteConfig.keywords, category, `fresh ${category}`],
    openGraph: {
      title: `${category} - HarvestHub`,
      description: `Browse ${category.toLowerCase()} from local farmers`,
      type: "website",
    },
  };
}

// ============= Structured Data (JSON-LD) =============

/**
 * Generate structured data for organization
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: [
      "https://facebook.com/harvesthub",
      "https://twitter.com/harvesthub",
      "https://instagram.com/harvesthub",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-555-HARVEST",
      contactType: "Customer Service",
      email: "support@harvesthub.com",
    },
  };
}

/**
 * Generate structured data for product
 */
export function generateProductSchema(product: {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  farmerName?: string;
  rating?: number;
  stock: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.imageUrl || siteConfig.ogImage,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.farmerName || "Local Farmer",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "PHP",
      availability: product.stock > 0 
        ? "https://schema.org/InStock" 
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}/products/${product.id}`,
    },
    aggregateRating: product.rating ? {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      ratingCount: 1,
    } : undefined,
  };
}

/**
 * Generate structured data for breadcrumbs
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

// ============= SEO Helper Functions =============

/**
 * Generate canonical URL
 */
export function generateCanonicalUrl(path: string): string {
  return `${siteConfig.url}${path}`;
}

/**
 * Generate alternate language links
 */
export function generateAlternateLinks(path: string) {
  return {
    canonical: generateCanonicalUrl(path),
    languages: {
      "en-US": generateCanonicalUrl(path),
      "x-default": generateCanonicalUrl(path),
    },
  };
}

/**
 * Render JSON-LD script tag
 */
export function renderJsonLd(data: object) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ============= SEO Components =============

/**
 * SEO wrapper component for pages
 */
export function SEO({
  title,
  description,
  keywords,
  image,
  children,
}: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}

// ============= Export Everything =============

export default {
  siteConfig,
  baseMetadata,
  generateProductMetadata,
  generateFarmerMetadata,
  generateCategoryMetadata,
  generateOrganizationSchema,
  generateProductSchema,
  generateBreadcrumbSchema,
  generateCanonicalUrl,
  generateAlternateLinks,
  renderJsonLd,
  SEO,
};
