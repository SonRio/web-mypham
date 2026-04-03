import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product, Translation } from '../types';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  t: Translation;
  onAddToCart: (product: Product) => void;
  key?: React.Key;
}

export default function ProductCard({ product, t, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-rose-50">
      <div className="relative aspect-square overflow-hidden group">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 gap-4">
          <button
            onClick={() => onAddToCart(product)}
            className="bg-white text-rose-700 p-3 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose-700 hover:text-white"
          >
            <ShoppingCart size={20} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="bg-white text-gray-800 p-3 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-all duration-300 hover:bg-gray-800 hover:text-white"
          >
            <Eye size={20} />
          </Link>
        </div>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-800 mt-1 hover:text-rose-700 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="text-sm font-semibold text-rose-700 hover:text-rose-800 transition-colors"
          >
            {t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
