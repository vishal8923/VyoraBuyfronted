'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { userAPI, wishlistAPI, adminAPI, WishlistItem } from '@/lib/api';
import { User, Settings, Heart, Trash2, Users, Eye, TrendingUp, Shield } from 'lucide-react';

export default function DashboardPage() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'user' | 'owner'>('user');

  // User state
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  // Wishlist state
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);

  // Admin state
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminLoading, setAdminLoading] = useState(true);
  const [totalVisitors, setTotalVisitors] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setAvatarUrl(user.avatarUrl || '');
      loadWishlist();
      if (user.role === 'owner') {
        loadAdminData();
      }
    }
  }, [user]);

  const loadWishlist = async () => {
    try {
      const res = await wishlistAPI.list();
      if (res.data.success) setWishlist(res.data.items);
    } catch {} finally {
      setWishlistLoading(false);
    }
  };

  const loadAdminData = async () => {
    try {
      const [usersRes, statsRes] = await Promise.all([
        adminAPI.getUsers(),
        import('@/lib/api').then(m => m.statsAPI.getVisitors())
      ]);
      if (usersRes.data.success) setAdminUsers(usersRes.data.users);
      if (statsRes.data.success) setTotalVisitors(statsRes.data.totalVisitors);
    } catch {} finally {
      setAdminLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg('');
    try {
      await userAPI.updateProfile({ name, avatarUrl });
      await refreshUser();
      setProfileMsg('Profile updated successfully!');
    } catch (err: any) {
      setProfileMsg(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleRemoveWishlist = async (id: string) => {
    try {
      await wishlistAPI.remove(id);
      setWishlist(prev => prev.filter(item => item._id !== id));
    } catch {}
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const isOwner = user.role === 'owner';

  return (
    <div className="min-h-[calc(100vh-60px)] bg-gradient-to-br from-[#f8faff] to-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-navy-900 mb-2">Dashboard</h1>
          <p className="text-gray-500">Manage your profile, wishlist, and more.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-3 mb-10">
          <button
            onClick={() => setActiveTab('user')}
            className={`border rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              activeTab === 'user'
                ? 'bg-brand-50 text-brand-600 border-brand-200'
                : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" />
              User Workspace
            </span>
          </button>
          {isOwner && (
            <button
              onClick={() => setActiveTab('owner')}
              className={`border rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeTab === 'owner'
                  ? 'bg-purple-50 text-purple-600 border-purple-200'
                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Owner Workspace
              </span>
            </button>
          )}
        </div>

        {/* USER WORKSPACE */}
        {activeTab === 'user' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-brand-600" />
                  </div>
                  <span className="text-sm text-gray-500">Wishlist Items</span>
                </div>
                <p className="text-3xl font-bold text-navy-900">{wishlist.length}</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-sm text-gray-500">Account Type</span>
                </div>
                <p className="text-xl font-bold text-navy-900 capitalize">{user.role}</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-500">Status</span>
                </div>
                <p className="text-xl font-bold text-green-600">Active</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Edit Profile */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="text-lg font-bold text-navy-900 mb-6 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-gray-400" />
                    Edit Profile
                  </h2>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white">
                      {initials}
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                      {isOwner && <p className="text-xs text-brand-600 mt-1 font-medium">Owner Account</p>}
                    </div>
                  </div>

                  {profileMsg && (
                    <div className={`rounded-xl p-3 mb-4 text-sm text-center font-medium ${
                      profileMsg.includes('success') ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'
                    }`}>
                      {profileMsg}
                    </div>
                  )}

                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={user.email}
                        disabled
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none text-gray-400 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Avatar URL</label>
                      <input
                        type="url"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        placeholder="https://example.com/avatar.jpg"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors placeholder-gray-400"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={profileLoading}
                      className="w-full bg-gradient-to-r from-brand-600 to-navy-700 hover:from-brand-700 hover:to-navy-800 text-white py-3 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-brand-500/20 disabled:opacity-50"
                    >
                      {profileLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Wishlist */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-gray-400" />
                      My Wishlist
                    </h2>
                    <span className="text-sm text-gray-500">{wishlist.length} items</span>
                  </div>

                  {wishlistLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-gray-50 rounded-xl p-4 animate-pulse flex gap-4">
                          <div className="w-24 h-24 bg-gray-200 rounded-xl" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3 bg-gray-200 rounded w-3/4" />
                            <div className="h-4 bg-gray-200 rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : wishlist.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                      <p className="text-gray-500">Your wishlist is empty</p>
                      <button onClick={() => router.push('/')} className="mt-3 text-brand-600 text-sm font-semibold hover:underline">
                        Browse Products
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {wishlist.map((item) => (
                        <div key={item._id} className="bg-gray-50 rounded-xl p-4 flex gap-4 hover:bg-gray-100 transition-colors group">
                          <div className="relative shrink-0">
                            <span className={`absolute -top-1 -left-1 text-[9px] font-bold px-1.5 py-0.5 rounded-md z-10 ${
                              item.source === 'Amazon' ? 'badge-amazon' : item.source === 'Walmart' ? 'badge-walmart' : 'badge-flipkart'
                            }`}>
                              {item.source}
                            </span>
                            <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center border border-gray-200 overflow-hidden">
                              {item.productImage ? (
                                <img
                                  src={item.productImage}
                                  alt={item.productTitle}
                                  className="w-full h-full object-contain p-1"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                  }}
                                />
                              ) : (
                                <svg className="w-10 h-10 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                  <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                                </svg>
                              )}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-1 line-clamp-2">{item.productTitle}</h3>
                            <p className="text-lg font-bold text-navy-900 mb-2">{item.productPrice || 'N/A'}</p>
                            <button
                              onClick={() => handleRemoveWishlist(item._id)}
                              className="text-xs text-red-500 hover:text-red-600 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="w-3 h-3" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* OWNER WORKSPACE */}
        {activeTab === 'owner' && isOwner && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-brand-600" />
                  </div>
                  <span className="text-sm text-gray-500">Total Users</span>
                </div>
                <p className="text-3xl font-bold text-navy-900">{adminUsers.length}</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-500">Total Visitors</span>
                </div>
                <p className="text-3xl font-bold text-navy-900">{totalVisitors.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-sm text-gray-500">Your Role</span>
                </div>
                <p className="text-xl font-bold text-purple-600">Owner</p>
              </div>
            </div>

            {/* Visitor Card */}
            <div className="bg-gradient-to-r from-brand-600 to-navy-700 rounded-2xl p-8 mb-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Eye className="w-6 h-6 text-brand-200" />
                    <span className="text-xs font-semibold text-brand-200 uppercase tracking-wider">Admin Analytics</span>
                  </div>
                  <h2 className="text-4xl font-black mb-1">{totalVisitors.toLocaleString()}</h2>
                  <p className="text-brand-200">Total Website Visitors (All Time)</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-300">Active</p>
                    <p className="text-xs text-brand-200 mt-1">System Status</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-400" />
                  Registered Users
                </h2>
                <p className="text-sm text-gray-500 mt-1">All users registered on VyoraBuy</p>
              </div>

              {adminLoading ? (
                <div className="p-6 space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse flex items-center gap-4">
                      <div className="w-9 h-9 bg-gray-200 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-1/4" />
                        <div className="h-3 bg-gray-200 rounded w-1/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">User</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Email</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Role</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminUsers.map((u) => (
                        <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                {u.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                              </div>
                              <span className="text-sm font-medium text-gray-800">{u.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">{u.email}</td>
                          <td className="px-6 py-4">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                              u.role === 'owner'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-brand-50 text-brand-600'
                            }`}>
                              {u.role === 'owner' ? 'Owner' : 'User'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
