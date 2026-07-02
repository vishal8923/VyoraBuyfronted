import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#f8faff] to-[#eef2ff] border-t border-gray-100 pt-12 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-navy-700 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <span className="text-lg font-extrabold text-navy-900">
                Vyora<span className="text-brand-600">Buy</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Compare. Choose. Save Smart.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-navy-900 mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">Home</Link></li>
              <li><Link href="/?q=electronics" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">Products</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">About</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold text-navy-900 mb-4 text-sm">Customer Service</h4>
            <ul className="space-y-2.5">
              <li><span className="text-sm text-gray-500">Shipping Policy</span></li>
              <li><span className="text-sm text-gray-500">Return Policy</span></li>
              <li><span className="text-sm text-gray-500">FAQ</span></li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="font-bold text-navy-900 mb-4 text-sm">Subscribe For Latest</h4>
            <p className="text-sm text-gray-500 mb-3">Get the latest updates on new products and upcoming sales.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white border border-gray-200 rounded-l-xl px-4 py-2.5 text-sm outline-none focus:border-brand-500 transition-colors"
              />
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-r-xl text-sm font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} VyoraBuy. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
