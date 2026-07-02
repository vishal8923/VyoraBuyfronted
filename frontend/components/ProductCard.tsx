'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/api';
import { ExternalLink } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

function getSourceBadge(source: string) {
  switch (source) {
    case 'Amazon': return <span className="badge-amazon text-[9px] font-bold px-1.5 py-0.5 rounded">Amazon</span>;
    case 'Walmart': return <span className="badge-walmart text-[9px] font-bold px-1.5 py-0.5 rounded">Walmart</span>;
    case 'Flipkart': return <span className="badge-flipkart text-[9px] font-bold px-1.5 py-0.5 rounded">Flipkart</span>;
    default: return null;
  }
}

function getProductCategory(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('phone') || lower.includes('iphone') || lower.includes('galaxy') || lower.includes('pixel')) return 'Smartphones';
  if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('notebook') || lower.includes('chromebook')) return 'Laptops';
  if (lower.includes('headphone') || lower.includes('earbuds') || lower.includes('airpods') || lower.includes('earphone')) return 'Audio';
  if (lower.includes('watch') || lower.includes('band') || lower.includes('tracker')) return 'Wearables';
  if (lower.includes('camera') || lower.includes('lens') || lower.includes('gopro')) return 'Cameras';
  if (lower.includes('shoe') || lower.includes('sneaker') || lower.includes('boot') || lower.includes('sandal')) return 'Footwear';
  if (lower.includes('cream') || lower.includes('moistur') || lower.includes('serum') || lower.includes('lotion')) return 'Beauty';
  if (lower.includes('tv') || lower.includes('monitor') || lower.includes('display')) return 'Displays';
  return 'Electronics';
}

export default function ProductCard({ product }: ProductCardProps) {
  const category = getProductCategory(product.title);

  const cardContent = (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-brand-200 transition-all duration-300 hover:shadow-lg hover:shadow-brand-100/50 hover:-translate-y-1.5 cursor-pointer h-full flex flex-col">
      <div className="p-4 bg-gray-50 flex items-center justify-center h-48 relative">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain rounded-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent && !parent.querySelector('.fallback-placeholder')) {
                const fallback = document.createElement('div');
                fallback.className = 'fallback-placeholder w-full h-full bg-gray-100 rounded-lg flex items-center justify-center';
                fallback.innerHTML = '<div class="text-center"><svg class="w-12 h-12 text-gray-300 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><span class="text-xs text-gray-400">Image unavailable</span></div>';
                parent.appendChild(fallback);
              }
            }}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-12 h-12 text-gray-300 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="m21 15-5-5L5 21"/>
              </svg>
              <span className="text-xs text-gray-400">Image unavailable</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 mb-2">
          {getSourceBadge(product.source)}
          <span className="text-xs text-gray-400">{category}</span>
        </div>
        <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-2 line-clamp-2 flex-1">
          {product.title}
        </h3>
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <span className="text-yellow-400 text-xs">{'★'.repeat(Math.min(5, Math.round(Number(product.rating) || 0)))}</span>
            <span className="text-xs text-gray-400">{product.rating}</span>
          </div>
        )}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-navy-900">{product.price || 'Price N/A'}</span>
          <ExternalLink className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );

  return (
    <Link
      href={`/product/${encodeURIComponent(product.productId)}?data=${encodeURIComponent(JSON.stringify(product))}`}
      className="block h-full"
    >
      {cardContent}
    </Link>
  );
}
