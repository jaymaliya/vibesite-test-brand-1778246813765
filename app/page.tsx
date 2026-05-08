export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "Aqua Slim Bottle",
      price: 29.99,
      originalPrice: 39.99,
      tag: "Bestseller",
      color: "#6366f1",
      capacity: "500ml",
      description: "Sleek and lightweight, perfect for daily hydration on the go.",
      image: "https://placehold.co/400x400/6366f1/ffffff?text=Aqua+Slim"
    },
    {
      id: 2,
      name: "Polar Insulated Flask",
      price: 49.99,
      originalPrice: 64.99,
      tag: "New",
      color: "#0ea5e9",
      capacity: "750ml",
      description: "Double-wall insulation keeps drinks cold 24hrs or hot 12hrs.",
      image: "https://placehold.co/400x400/0ea5e9/ffffff?text=Polar+Flask"
    },
    {
      id: 3,
      name: "Terra Glass Bottle",
      price: 34.99,
      originalPrice: 44.99,
      tag: "Eco-Friendly",
      color: "#10b981",
      capacity: "600ml",
      description: "Borosilicate glass with protective silicone sleeve. Pure taste guaranteed.",
      image: "https://placehold.co/400x400/10b981/ffffff?text=Terra+Glass"
    },
    {
      id: 4,
      name: "Sport Pro Bottle",
      price: 24.99,
      originalPrice: 34.99,
      tag: "Popular",
      color: "#f59e0b",
      capacity: "1000ml",
      description: "High-flow sports cap for intense workouts. BPA-free Tritan plastic.",
      image: "https://placehold.co/400x400/f59e0b/ffffff?text=Sport+Pro"
    },
    {
      id: 5,
      name: "Matte Elite Bottle",
      price: 44.99,
      originalPrice: 59.99,
      tag: "Premium",
      color: "#8b5cf6",
      capacity: "650ml",
      description: "Powder-coated stainless steel with a sophisticated matte finish.",
      image: "https://placehold.co/400x400/8b5cf6/ffffff?text=Matte+Elite"
    },
    {
      id: 6,
      name: "Mini Travel Bottle",
      price: 19.99,
      originalPrice: 27.99,
      tag: "Compact",
      color: "#ec4899",
      capacity: "350ml",
      description: "Ultra-compact design for travel, gym bags, and kids. Leak-proof guaranteed.",
      image: "https://placehold.co/400x400/ec4899/ffffff?text=Mini+Travel"
    }
  ];

  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: "BPA-Free Materials",
      desc: "All our bottles are crafted from safe, certified BPA-free materials."
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      title: "Free Shipping",
      desc: "Enjoy free shipping on all orders over $35. Fast and reliable delivery."
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: "30-Day Returns",
      desc: "Not satisfied? Return any product within 30 days for a full refund."
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "Lifetime Warranty",
      desc: "We stand behind our products with an industry-leading lifetime warranty."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-brand-light text-brand-primary text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
                New Collection 2024
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Hydrate in
                <span className="text-brand-primary"> Style</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Discover our premium collection of bottles — engineered for performance, designed for modern living. Every sip, elevated.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="btn-primary">
                  Shop Now
                </a>
                <a href="#about" className="btn-outline">
                  Learn More
                </a>
              </div>
              <div className="flex items-center gap-6 mt-10">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">10k+</p>
                  <p className="text-xs text-gray-500 mt-0.5">Happy Customers</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">50+</p>
                  <p className="text-xs text-gray-500 mt-0.5">Products</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">4.9★</p>
                  <p className="text-xs text-gray-500 mt-0.5">Average Rating</p>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-purple-400/10 rounded-3xl" />
              <img
                src="https://placehold.co/540x460/6366f1/ffffff?text=Premium+Bottles"
                alt="Premium Bottles Collection"
                className="relative rounded-3xl shadow-2xl w-full max-w-md object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Eco-Certified</p>
                    <p className="text-xs text-gray-500">Sustainable Materials</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center text-brand-primary">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{f.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-light text-brand-primary text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
              Our Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Shop Premium Bottles</h2>
            <p className="text-gray-500 max-w-xl mx-auto">From daily hydration to intense workouts, we have the perfect bottle for every occasion.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="card group">
                <div className="relative overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: product.color }}
                  >
                    {product.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full font-medium">{product.capacity}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    </div>
                    <a
                      href="/checkout"
                      className="text-sm font-semibold text-brand-primary border border-brand-primary px-4 py-2 rounded-lg hover:bg-brand-primary hover:text-white transition-all duration-200"
                    >
                      Add to Cart
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/checkout" className="btn-primary inline-block">View All Products</a>
          </div>
        </div>
      </section>

      {/* About / Banner */}
      <section id="about" className="py-20 bg-gradient-to-br from-brand-dark to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-white/10 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight">
                Designed for the Modern Consumer
              </h2>
              <p className="text-indigo-200 leading-relaxed mb-6">
                At Test Brand, we believe hydration should be effortless and stylish. Our bottles are crafted with precision using sustainable materials, built to last a lifetime and complement your everyday aesthetic.
              </p>
              <p className="text-indigo-200 leading-relaxed mb-8">
                From the boardroom to the trail, our minimalist designs adapt to every environment without sacrificing performance.
              </p>
              <a href="/checkout" className="inline-block bg-white text-brand-primary font-semibold py-3 px-8 rounded-lg hover:bg-indigo-50 transition-colors">
                Shop the Collection
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://placehold.co/260x280/4f46e5/ffffff?text=Bottle+01" alt="Bottle 01" className="rounded-2xl w-full object-cover" />
              <img src="https://placehold.co/260x280/7c3aed/ffffff?text=Bottle+02" alt="Bottle 02" className="rounded-2xl w-full object-cover mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-gray-500">Trusted by thousands of happy customers worldwide.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex M.", review: "Absolutely love my Polar Flask! Keeps my coffee hot all morning.", rating: 5 },
              { name: "Sarah K.", review: "The Terra Glass bottle is stunning. Clean taste and eco-friendly!", rating: 5 },
              { name: "Jordan P.", review: "Sport Pro is my gym essential now. Huge capacity and easy to clean.", rating: 5 }
            ].map((t, i) => (
              <div key={i} className="card p-6">
                <div className="flex text-yellow-400 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">&quot;{t.review}&quot;</p>
                <p className="font-semibold text-gray-900 text-sm">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-primary py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Ready to Upgrade Your Hydration?</h2>
          <p className="text-indigo-200 mb-8">Shop our full collection and find the perfect bottle for your lifestyle. Free shipping on orders over $35.</p>
          <a href="/checkout" className="inline-block bg-white text-brand-primary font-bold py-3 px-10 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
            Shop Now
          </a>
        </div>
      </section>
    </div>
  );
}
