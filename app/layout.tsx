import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Test Brand | Premium Bottles',
  description: 'A test site for bottles — modern, clean, and minimalist design.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-gray-50 font-sans">
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 2h8l2 4v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6l2-4z" />
                    <line x1="6" y1="10" x2="18" y2="10" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">Test Brand</span>
              </a>
              <nav className="hidden md:flex items-center gap-8">
                <a href="/" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">Home</a>
                <a href="/#products" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">Shop</a>
                <a href="/#about" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">About</a>
              </nav>
              <a href="/checkout" className="btn-primary text-sm py-2 px-4">
                Shop Now
              </a>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-brand-dark text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 bg-brand-primary rounded-md flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 2h8l2 4v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6l2-4z" />
                      <line x1="6" y1="10" x2="18" y2="10" />
                    </svg>
                  </div>
                  <span className="font-bold text-lg">Test Brand</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">Premium bottles crafted for modern consumers. Quality meets minimalist design.</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="/" className="text-gray-400 text-sm hover:text-white transition-colors">Home</a></li>
                  <li><a href="/#products" className="text-gray-400 text-sm hover:text-white transition-colors">Shop</a></li>
                  <li><a href="/checkout" className="text-gray-400 text-sm hover:text-white transition-colors">Checkout</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Contact</h4>
                <ul className="space-y-2">
                  <li className="text-gray-400 text-sm">support@testbrand.com</li>
                  <li className="text-gray-400 text-sm">+1 (800) 123-4567</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-10 pt-6 text-center">
              <p className="text-gray-500 text-xs">© {new Date().getFullYear()} Test Brand. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
