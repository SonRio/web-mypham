import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../translations';
import { Product, Translation } from '../types';
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';

interface ProductDetailProps {
  t: Translation;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetail({ t, onAddToCart }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-rose-700 font-bold hover:underline"
          >
            {t.backToShop}
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-500 hover:text-rose-700 transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">{t.backToShop}</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-rose-50 bg-gray-50"
          >
            <img
              src={product.image}
              alt={product.name}
              width={800}
              height={800}
              fetchPriority="high"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center space-x-2 bg-rose-50 px-4 py-2 rounded-full text-rose-700 text-sm font-bold mb-6">
              <Star size={16} fill="currentColor" />
              <span>Best Seller</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-3xl font-black text-rose-700 mb-8">${product.price}</p>

            <div className="space-y-6 mb-10">
              <p className="text-gray-600 text-lg leading-relaxed">
                {product.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                <div className="flex items-center space-x-3 text-gray-600">
                  <ShieldCheck size={20} className="text-rose-700" />
                  <span className="text-sm font-medium">Dermatologist Tested</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Truck size={20} className="text-rose-700" />
                  <span className="text-sm font-medium">Free Shipping over $50</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <RefreshCcw size={20} className="text-rose-700" />
                  <span className="text-sm font-medium">30-Day Returns</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onAddToCart(product)}
                className="flex-1 bg-rose-700 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-rose-300 flex items-center justify-center space-x-2 hover:bg-rose-800 transition-colors"
              >
                <ShoppingCart size={20} />
                <span>{t.addToCart}</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-colors"
              >
                {t.buyNow}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-32">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black text-gray-900">{t.relatedProducts}</h2>
              <div className="h-1 w-20 bg-rose-700 rounded-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  t={t}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
