import { Metadata } from "next";
import { generateProductMetadata, generateProductSchema, renderJsonLd, siteConfig } from "@/lib/seo";
import { fetchISRData } from "@/lib/dataFetching";
import { Product } from "@/interfaces/api";

// ============= SERVER COMPONENT WITH ISR =============

/**
 * Generate static paths for product pages (SSG)
 * This will pre-render popular products at build time
 */
export async function generateStaticParams() {
  try {
    const products = await fetch(`${siteConfig.url}/api/products?limit=20`).then(res => res.json());
    
    return products.data?.map((product: Product) => ({
      id: product.id,
    })) || [];
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

/**
 * Generate metadata for product page (SEO)
 */
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const product = await fetchISRData<Product>(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/products/${params.id}`,
      300 // Revalidate every 5 minutes
    );
    
    return generateProductMetadata(product);
  } catch (error) {
    return {
      title: "Product Not Found",
      description: "The product you're looking for doesn't exist.",
    };
  }
}

/**
 * Product Details Page Component (Server Component with ISR)
 */
export default async function ProductPage({ params }: { params: { id: string } }) {
  let product: Product | null = null;
  let error = null;

  try {
    product = await fetchISRData<Product>(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/products/${params.id}`,
      300, // Revalidate every 5 minutes
      { next: { tags: [`product-${params.id}`] } }
    );
  } catch (err) {
    error = "Failed to load product";
    console.error(err);
  }

  if (error || !product) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <article className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </article>
      </main>
    );
  }

  // Generate structured data for SEO
  const productSchema = generateProductSchema(product);

  return (
    <>
      {/* JSON-LD Structured Data */}
      {renderJsonLd(productSchema)}

      <main className="min-h-screen bg-gray-50">
        <article className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb for SEO */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-sm">
              <li><a href="/" className="text-green-600 hover:underline">Home</a></li>
              <li className="text-gray-500">/</li>
              <li><a href="/products" className="text-green-600 hover:underline">Products</a></li>
              <li className="text-gray-500">/</li>
              <li className="text-gray-900">{product.name}</li>
            </ol>
          </nav>

          {/* Product Details */}
          <section className="bg-white rounded-lg shadow-lg p-6">
            <header>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              {product.farmerName && (
                <p className="text-gray-600 mb-4">by <strong>{product.farmerName}</strong></p>
              )}
            </header>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Product Image */}
              <figure>
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={`${product.name} - Fresh ${product.category}`}
                    className="w-full h-96 object-cover rounded-lg"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400">No image available</span>
                  </div>
                )}
              </figure>

              {/* Product Info */}
              <div>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Description</dt>
                    <dd className="mt-1 text-gray-900">{product.description}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500">Price</dt>
                    <dd className="mt-1 text-2xl font-bold text-green-600">
                      ₱{product.price.toFixed(2)} <span className="text-sm text-gray-600">/ {product.unit}</span>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500">Category</dt>
                    <dd className="mt-1 text-gray-900">{product.category}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-gray-500">Stock</dt>
                    <dd className="mt-1 text-gray-900">{product.stock} available</dd>
                  </div>
                </dl>

                <button
                  className="mt-6 w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}

/**
 * Enable ISR (Incremental Static Regeneration)
 * Pages will be regenerated in the background every 5 minutes
 */
export const revalidate = 300;
