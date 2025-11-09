"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthenticatedHeader from "@/components/AuthenticatedHeader";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rewardPoints: number;
  imageUrl: string;
  category: string;
  stock: number;
  createdAt: string;
}

// Product gradients for fallback display
const productGradients: Record<string, string> = {
  "Builder Tee": "from-purple-500 to-indigo-600",
  "Code & Chill Tee": "from-pink-500 to-rose-600",
  "Infinity Cube Fidget": "from-cyan-500 to-blue-600",
  "Magnetic Fidget Rings": "from-emerald-500 to-teal-600",
  "Strategy Board Game": "from-amber-500 to-orange-600",
  "Team Building Card Game": "from-violet-500 to-purple-600",
  "Multiplayer Party Game": "from-fuchsia-500 to-pink-600",
  "Puzzle Challenge Set": "from-red-500 to-orange-600",
  "Desk Fidget Spinner": "from-lime-500 to-green-600",
  "Classic Hoodie": "from-slate-600 to-slate-800",
  "Stress Relief Cube": "from-sky-500 to-blue-600",
  "Cooperative Board Game": "from-indigo-500 to-purple-600",
};

export default function MerchandisePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Fetch products from API
  React.useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) return null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <AuthenticatedHeader />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-xl text-slate-600">Loading products...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <AuthenticatedHeader />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1920&h=1080&fit=crop"
            alt="Hero background"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-orange-500/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link
            href="/happify"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-colors"
          >
            <span>←</span>
            <span>Back to Happify</span>
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Apparel Collection</h1>
          <p className="text-2xl md:text-3xl font-light mb-8">
            High-performance merch built for builders
          </p>
          <button
            onClick={() => {
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-full hover:bg-slate-100 transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            Explore the latest drop
          </button>
        </div>
      </div>

      {/* Products Section */}
      <main id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
              style={{
                animation: `fadeUp 0.6s ease forwards ${index * 0.05}s`,
                opacity: 0,
              }}
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden bg-slate-100">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    e.currentTarget.style.display = 'none';
                    const gradient = productGradients[product.name] || 'from-slate-400 to-slate-600';
                    e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', ...gradient.split(' '));
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-full group-hover:translate-y-0 px-6 py-2 bg-black text-white font-semibold rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 z-10">
                  Quick View
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">₹{product.price}</div>
                    <div className="text-xs text-slate-500">{product.rewardPoints} reward points</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Story Section */}
        <div className="mt-20 bg-white rounded-3xl p-12 shadow-xl text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Discover BuilderWear—the store designed for the community.
          </h2>
          <p className="text-lg text-slate-600 mb-4 leading-relaxed">
            We create high-quality apparel for makers, developers, and creators who demand both style and functionality. 
            Every piece is crafted with attention to detail, using premium materials that stand up to your daily grind.
          </p>
          <p className="text-sm text-slate-400 italic mt-8">
            Our store runs on Shopify · Powered by passion
          </p>
        </div>
      </main>

      {/* Product Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-96 bg-slate-100 flex items-center justify-center relative overflow-hidden">
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to gradient if image fails to load
                  e.currentTarget.style.display = 'none';
                  const gradient = productGradients[selectedProduct.name] || 'from-slate-400 to-slate-600';
                  e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', ...gradient.split(' '));
                }}
              />
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">{selectedProduct.name}</h2>
              <p className="text-slate-600 mb-6">{selectedProduct.description}</p>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="text-4xl font-bold text-slate-900">₹{selectedProduct.price}</div>
                  <div className="text-sm text-slate-500">{selectedProduct.rewardPoints} reward points</div>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
                <button
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
