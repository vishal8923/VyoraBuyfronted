'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Search, Heart, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';

const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Sports'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-navy-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-navy-900 hidden sm:block">
            Vyora<span className="text-brand-600">Buy</span>
          </span>
        </Link>

        {/* Nav Links - Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-semibold text-brand-600 border-b-2 border-brand-600 pb-0.5">Home</Link>
          <Link href="/?q=electronics" className="text-sm font-medium text-gray-500 hover:text-navy-800 transition-colors">Products</Link>
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-navy-800 transition-colors">About</Link>
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-navy-800 transition-colors">Contact</Link>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-xl mx-4">
          <div className="glass rounded-2xl flex items-center w-full px-4 py-2 search-glow transition-all duration-300 border border-gray-200">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for Products, Categories..."
              className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
            />
            <button type="submit" className="ml-2 bg-brand-600 hover:bg-brand-700 text-white w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          <Link href="/?q=wishlist" className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors relative hidden sm:flex">
            <Heart className="w-5 h-5 text-gray-600" />
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 glass rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">{user.name.split(' ')[0]}</span>
              </button>

              {showDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setShowDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); setShowDropdown(false); }}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              className="bg-navy-800 hover:bg-navy-900 text-white px-4 md:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-navy-800/20"
            >
              Login / Sign up
            </Link>
          )}

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 rounded-xl hover:bg-gray-100">
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="flex items-center glass rounded-2xl px-4 py-2 border border-gray-200">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
            />
          </form>
          <Link href="/" onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium text-gray-700">Home</Link>
          <Link href="/?q=electronics" onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium text-gray-700">Products</Link>
          <Link href="/dashboard" onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium text-gray-700">Dashboard</Link>
        </div>
      )}
    </nav>
  );
}
