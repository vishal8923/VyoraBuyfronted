import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('vyorabuy_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export interface Product {
  productId: string;
  title: string;
  price: string;
  image: string;
  link: string;
  rating: string;
  reviews: string;
  source: 'Amazon' | 'Walmart' | 'Flipkart';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'owner';
  avatarUrl: string;
}

export interface WishlistItem {
  _id: string;
  userId: string;
  productId: string;
  productTitle: string;
  productPrice: string;
  productImage: string;
  productLink: string;
  source: string;
  addedAt: string;
}

export const authAPI = {
  signup: (data: { name: string; email: string; password: string }) =>
    api.post('/api/auth/signup', data),
  login: (data: { email: string; password: string }) =>
    api.post('/api/auth/login', data),
  me: () => api.get('/api/auth/me')
};

export const userAPI = {
  updateProfile: (data: { name?: string; avatarUrl?: string }) =>
    api.put('/api/user/update-profile', data)
};

export const productAPI = {
  search: (query: string) =>
    api.get(`/api/products/search?query=${encodeURIComponent(query)}`)
};

export const wishlistAPI = {
  add: (data: {
    productId: string;
    productTitle: string;
    productPrice: string;
    productImage: string;
    productLink: string;
    source: string;
  }) => api.post('/api/wishlist/add', data),
  list: () => api.get('/api/wishlist/list'),
  remove: (id: string) => api.delete(`/api/wishlist/remove/${id}`)
};

export const statsAPI = {
  getVisitors: () => api.get('/api/stats/visitors'),
  increment: () => api.post('/api/stats/increment')
};

export const adminAPI = {
  getUsers: () => api.get('/api/admin/users')
};

export default api;
