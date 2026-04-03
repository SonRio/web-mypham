import { useMemo } from 'react';
import { motion } from 'motion/react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import StoreLocator from '../components/StoreLocator';
import { products } from '../translations';
import { Product, Translation } from '../types';
import { Heart, Sparkles, ShieldCheck, Truck, Leaf, Star, Quote, ArrowRight } from 'lucide-react';

interface HomeProps {
  t: Translation;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function Home({ t, activeCategory, setActiveCategory, onAddToCart }: HomeProps) {
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const categories = [
    { id: 'all', label: t.all },
    { id: 'skincare', label: t.skincare },
    { id: 'makeup', label: t.makeup },
    { id: 'fragrance', label: t.fragrance },
  ];

  const benefits = [
    { icon: <Leaf className="text-rose-700" />, title: t.organic, desc: "Pure natural ingredients for your skin." },
    { icon: <ShieldCheck className="text-rose-700" />, title: t.crueltyFree, desc: "Never tested on animals, ever." },
    { icon: <Truck className="text-rose-700" />, title: t.fastShipping, desc: "Delivered to your door in 2-3 days." },
    { icon: <Sparkles className="text-rose-700" />, title: "Premium Quality", desc: "Dermatologist tested and approved." },
  ];

  const testimonials = [
    { name: "Sarah J.", role: "Skincare Enthusiast", text: "The Rose Glow Serum changed my life. My skin has never looked so radiant!", rating: 5 },
    { name: "Emily R.", role: "Makeup Artist", text: "The Velvet Matte Lipstick is my new go-to for all my clients. The finish is incredible.", rating: 5 },
    { name: "Michael T.", role: "Verified Buyer", text: "Fast shipping and beautiful packaging. Glow Cosmetics really cares about the details.", rating: 4 },
  ];

  return (
    <div className="pt-0">
      <Hero t={t} />

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-rose-50/50 border border-rose-100 hover:bg-rose-50 transition-colors group"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories Grid */}
      <section className="py-20 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">{t.categories}</h2>
            <div className="h-1.5 w-20 bg-rose-700 rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 'skincare', label: t.skincare, img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop" },
              { id: 'makeup', label: t.makeup, img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop" },
              { id: 'fragrance', label: t.fragrance, img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop" },
            ].map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative h-80 rounded-3xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={cat.img}
                  alt={cat.label}
                  loading="lazy"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-black mb-2">{cat.label}</h3>
                    <div className="flex items-center space-x-2 text-sm font-bold text-rose-400 group-hover:text-rose-300 transition-colors">
                      <span>Explore</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-gray-900 mb-2">{t.featuredProducts}</h2>
              <div className="h-1.5 w-20 bg-amber-400 rounded-full" />
            </motion.div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-rose-700 text-white shadow-lg shadow-rose-200'
                      : 'bg-gray-50 text-gray-600 hover:bg-rose-50 hover:text-rose-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                t={t}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-rose-700/10 blur-3xl -z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">Crafting Beauty with <span className="text-rose-400">Intention</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Founded in 2026, Glow Cosmetics was born from a simple belief: that beauty should be as kind to the planet as it is to your skin. We combine cutting-edge dermatological science with the purest botanical extracts.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-3xl font-black text-amber-400 mb-1">50k+</p>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">Happy Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-amber-400 mb-1">100%</p>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">Vegan Formula</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop"
                alt="Brand Story"
                loading="lazy"
                width={800}
                height={800}
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-rose-700 p-8 rounded-2xl hidden sm:block">
                <Quote size={40} className="text-white opacity-50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">{t.testimonials}</h2>
            <div className="h-1.5 w-20 bg-amber-400 rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl relative border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-rose-100/30 transition-all duration-300"
              >
                <Quote size={32} className="text-rose-200 mb-4" />
                <p className="text-gray-600 mb-6 leading-relaxed text-[15px]">"{testi.text}"</p>
                <div className="flex mb-4">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-700 to-rose-500 flex items-center justify-center text-white text-sm font-bold">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{testi.name}</p>
                    <p className="text-xs text-gray-500">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locator Section */}
      <StoreLocator t={t} />

      {/* Newsletter Section */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-rose-100">
            <Heart className="mx-auto text-rose-700 mb-6" size={48} fill="currentColor" />
            <h2 className="text-3xl font-black text-gray-900 mb-4">Join the Glow Club</h2>
            <p className="text-gray-600 mb-8">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-gray-50 border-none focus:ring-2 focus:ring-rose-700 outline-none"
              />
              <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
