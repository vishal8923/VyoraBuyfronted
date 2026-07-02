import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'VyoraBuy – AI Product Search & Price Comparison',
  description: 'Compare real-time prices from Amazon, Walmart, and Flipkart. Save money on every purchase with intelligent search.',
  keywords: 'price comparison, Amazon, Walmart, Flipkart, product search, best deals'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen pt-[60px]">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
