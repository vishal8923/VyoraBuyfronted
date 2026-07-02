'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { wishlistAPI, Product } from '@/lib/api';
import { ArrowLeft, Heart, ExternalLink, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

function getSourceBadge(source: string) {
  switch (source) {
    case 'Amazon': return <span className="badge-amazon text-xs font-bold px-2.5 py-1 rounded-lg">Amazon</span>;
    case 'Walmart': return <span className="badge-walmart text-xs font-bold px-2.5 py-1 rounded-lg">Walmart</span>;
    case 'Flipkart': return <span className="badge-flipkart text-xs font-bold px-2.5 py-1 rounded-lg">Flipkart</span>;
    default: return null;
  }
}

function getProductSpecs(title: string): string[] {
  const specs: string[] = [];
  const lower = title.toLowerCase();
  if (lower.includes('wireless')) specs.push('Wireless');
  if (lower.includes('bluetooth')) specs.push('Bluetooth');
  if (lower.includes('noise cancelling') || lower.includes('noise-cancelling')) specs.push('Noise Cancelling');
  if (lower.includes('5g')) specs.push('5G');
  if (lower.includes('4k')) specs.push('4K');
  if (lower.includes('128gb') || lower.includes('256gb') || lower.includes('512gb') || lower.includes('1tb')) {
    const match = title.match(/(128gb|256gb|512gb|1tb)/i);
    if (match) specs.push(match[1].toUpperCase());
  }
  if (lower.includes('16gb') || lower.includes('8gb') || lower.includes('32gb')) {
    const match = title.match(/(16gb|8gb|32gb)/i);
    if (match) specs.push(match[1].toUpperCase());
  }
  if (lower.includes('oled')) specs.push('OLED');
  if (lower.includes('amoled')) specs.push('AMOLED');
  if (lower.includes('retina')) specs.push('Retina');
  if (lower.includes('pro')) specs.push('Pro');
  if (lower.includes('max')) specs.push('Max');
  if (lower.includes('ultra')) specs.push('Ultra');
  if (lower.includes('mini')) specs.push('Mini');
  if (specs.length === 0) specs.push('Premium');
  return specs.slice(0, 5);
}

export default function ProductDetailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistMsg, setWishlistMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  let product: Product | null = null;
  try {
    const data = searchParams.get('data');
    if (data) product = JSON.parse(decodeURIComponent(data));
  } catch {
    product = null;
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-navy-900 mb-4">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product data could not be loaded.</p>
          <Link href="/" className="bg-brand-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  const specs = getProductSpecs(product.title);

  const handleAddWishlist = async () => {
    if (!user) {
      router.push('/auth');
      return;
    }
    setWishlistLoading(true);
    setWishlistMsg('');
    try {
      await wishlistAPI.add({
        productId: product!.productId,
        productTitle: product!.title,
        productPrice: product!.price,
        productImage: product!.image,
        productLink: product!.link,
        source: product!.source
      });
      setWishlistMsg('Added to wishlist!');
    } catch (err: any) {
      setWishlistMsg(err.response?.data?.message || 'Could not add to wishlist');
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-60px)] bg-gradient-to-br from-[#f8faff] to-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back */}
        <button onClick={() => router.back()} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to results
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl shadow-brand-100/20 border border-gray-100 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left: Image */}
            <div className="bg-gray-50 p-8 flex items-center justify-center min-h-[400px]">
              {product.image && !imgError ? (
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-96 object-contain rounded-2xl"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-80 h-80 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200">
                  <div className="text-center">
                    <svg className="w-20 h-20 text-gray-300 mx-auto mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <path d="m21 15-5-5L5 21"/>
                    </svg>
                    <span className="text-sm text-gray-400">Image unavailable</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Details */}
            <div className="p-8 lg:p-10 flex flex-col">
              {/* Source Badge */}
              <div className="mb-4">
                {getSourceBadge(product.source)}
              </div>

              {/* Title */}
              <h1 className="text-2xl lg:text-3xl font-bold text-navy-900 leading-tight mb-4">
                {product.title}
              </h1>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-black text-navy-900">{product.price || 'Price N/A'}</span>
              </div>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < Math.round(Number(product!.rating) || 0) ? 'text-yellow-400' : 'text-gray-200'}`} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{product.rating} rating</span>
                  {product.reviews && <span className="text-sm text-gray-400">({product.reviews} reviews)</span>}
                </div>
              )}

              {/* Spec Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {specs.map((spec, i) => (
                  <span key={i} className="bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-brand-100">
                    {spec}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="space-y-3 mt-auto">
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-brand-600 to-navy-700 hover:from-brand-700 hover:to-navy-800 text-white py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-brand-500/25"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={handleAddWishlist}
                  disabled={wishlistLoading}
                  className="flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-3.5 rounded-xl font-semibold text-sm transition-colors border border-gray-200 disabled:opacity-50"
                >
                  <Heart className="w-4 h-4" />
                  {wishlistLoading ? 'Adding...' : 'Add to Wishlist'}
                </button>

                {wishlistMsg && (
                  <p className={`text-center text-sm font-medium ${wishlistMsg.includes('Added') ? 'text-green-600' : 'text-red-500'}`}>
                    {wishlistMsg}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
