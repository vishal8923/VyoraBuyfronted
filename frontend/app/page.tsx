'use client';

import React, { Suspense, useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { productAPI, Product, statsAPI } from '@/lib/api';

const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports'];

const floatingImages = [
  { src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop', alt: 'Laptop', className: 'fp-1 absolute top-[10%] left-[5%] w-44 rounded-2xl hidden lg:block', delay: 0.3 },
  { src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=280&h=280&fit=crop', alt: 'Headphones', className: 'fp-2 absolute top-[15%] right-[8%] w-40 rounded-2xl hidden lg:block', delay: 0.5 },
  { src: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=260&h=180&fit=crop', alt: 'Phone', className: 'fp-3 absolute bottom-[25%] left-[12%] w-36 rounded-2xl hidden lg:block', delay: 0.7 },
  { src: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=240&h=240&fit=crop', alt: 'Headphones 2', className: 'fp-4 absolute bottom-[20%] right-[15%] w-32 rounded-2xl hidden lg:block', delay: 0.9 },
  { src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=180&h=180&fit=crop', alt: 'Watch', className: 'fp-5 absolute top-[40%] left-[3%] w-28 rounded-2xl hidden lg:block', delay: 1.1 }
];

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`${className} bg-gray-100 flex items-center justify-center border border-gray-200`}>
        <span className="text-gray-400 text-xs text-center px-2">Image unavailable</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <HomePageContent />
    </Suspense>
  );
}

function HomePageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [apiError, setApiError] = useState('');

  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    setApiError('');
    try {
      const res = await productAPI.search(query.trim());
      if (res.data.success) {
        setProducts(res.data.results || []);
        if ((res.data.results || []).length === 0) {
          setApiError('No products found for this query. Try a different search term.');
        }
      } else {
        setApiError(res.data.message || 'Search failed');
        setProducts([]);
      }
    } catch (err: any) {
      if (err.response?.status === 500) {
        setApiError('API Error: Please configure product APIs');
      } else {
        setApiError('API Error: Please configure product APIs');
      }
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery, handleSearch]);

  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('vyorabuy_visited')) {
      statsAPI.increment().catch(() => {});
      sessionStorage.setItem('vyorabuy_visited', '1');
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      handleSearch(searchQuery || 'trending products');
    } else {
      handleSearch(cat);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-bg relative min-h-[85vh] flex flex-col items-center justify-center px-6 overflow-hidden">
        {floatingImages.map((img, i) => (
          <ImageWithFallback key={i} src={img.src} alt={img.alt} className={`floating-product ${img.className}`} />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-600 to-navy-700 flex items-center justify-center shadow-2xl shadow-brand-500/30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 text-navy-900">
            Vyora<span className="text-brand-600">Buy</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 font-medium mb-10">Compare. Choose. Save Smart.</p>

          {/* Search */}
          <form onSubmit={handleFormSubmit} className="max-w-2xl mx-auto">
            <div className="glass-strong rounded-2xl p-2 search-glow transition-all duration-300 border border-gray-200">
              <div className="flex items-center bg-white rounded-2xl px-5 py-3 border border-gray-100">
                <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for Products, Categories..."
                  className="bg-transparent outline-none text-base text-gray-700 placeholder-gray-400 w-full"
                />
                <button
                  type="submit"
                  className="ml-3 bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 shrink-0 shadow-lg shadow-brand-500/25"
                >
                  Search
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </section>

      {/* Category Pills */}
      <section className="max-w-7xl mx-auto px-6 -mt-4 mb-8 relative z-10">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      {!searched && (
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <div className="bg-gradient-to-br from-[#1a1a2e] to-[#2d1b69] rounded-3xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-14">
            <div className="text-white mb-8 md:mb-0">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-300 mb-3">Featured: Vyora Audio</p>
              <h2 className="text-3xl md:text-5xl font-black leading-tight mb-4">PREMIUM SOUND,<br/>EXCLUSIVE OFFER</h2>
              <p className="text-gray-300 text-sm max-w-md mb-6">Discover premium audio equipment with AI-powered price comparison across Amazon, Walmart, and Flipkart.</p>
              <button
                onClick={() => { setSelectedCategory('Electronics'); handleSearch('headphones'); }}
                className="bg-white text-navy-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg"
              >
                Shop Category
              </button>
            </div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
              alt="Premium Headphones"
              className="w-64 h-64 object-cover rounded-3xl hidden md:block"
            />
          </div>
        </section>
      )}

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        {searched && (
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">
              {products.length > 0 ? `Results for "${initialQuery || searchQuery}"` : 'No Results'}
            </h2>
            <p className="text-gray-500">
              {products.length > 0 ? `Found ${products.length} products from Amazon, Walmart & Flipkart` : 'Try a different search term'}
            </p>
          </div>
        )}

        {!searched && (
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">Best Seller Products</h2>
            <p className="text-gray-500">Real-time prices from Amazon, Walmart & Flipkart</p>
          </div>
        )}

        {apiError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 text-center">
            <p className="text-sm text-red-600 font-medium">{apiError}</p>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-100" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-gray-100 rounded w-1/3" />
                  <div className="h-4 bg-gray-100 rounded w-full" />
                  <div className="h-4 bg-gray-100 rounded w-2/3" />
                  <div className="h-6 bg-gray-100 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <motion.div
                key={product.productId || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : searched ? null : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="h-48 bg-gray-50 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="m21 15-5-5L5 21"/>
                  </svg>
                </div>
                <div className="p-4">
                  <div className="h-3 bg-gray-100 rounded w-1/3 mb-2" />
                  <div className="h-4 bg-gray-100 rounded w-full mb-1" />
                  <div className="h-4 bg-gray-100 rounded w-2/3 mb-3" />
                  <div className="h-6 bg-gray-100 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Features */}
      {!searched && (
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-brand-600" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">AI-Powered Search</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Advanced algorithms find the best products matching your exact needs across multiple stores.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">Real-Time Prices</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Live price comparisons from Amazon, Walmart, and Flipkart updated every hour.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">Smart Wishlist</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Save your favorite products and track price changes across all platforms.</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
