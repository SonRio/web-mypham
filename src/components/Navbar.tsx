import { motion } from 'motion/react';
import { ShoppingBag, Globe, Menu, X, Package } from 'lucide-react';
import { Language, Translation } from '../types';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translation;
  cartCount: number;
}

export default function Navbar({ lang, setLang, t, cartCount }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-black tracking-tighter text-rose-700"
            >
              GLOW.
            </motion.span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-rose-700 transition-colors">Home</Link>
            <a href="/#products" className="text-sm font-medium text-gray-600 hover:text-rose-700 transition-colors">Shop</a>
            <Link to="/orders" className="text-sm font-medium text-gray-600 hover:text-rose-700 transition-colors flex items-center gap-1">
              <Package size={16} />
              {t.orders}
            </Link>

            <div className="flex items-center space-x-4 border-l border-gray-200 pl-8">
              <button
                onClick={() => setLang(lang === 'en' ? 'vi' : 'en')}
                className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-rose-700 transition-colors"
              >
                <Globe size={18} />
                <span>{lang.toUpperCase()}</span>
              </button>

              <div className="relative cursor-pointer group">
                <ShoppingBag size={22} className="text-gray-600 group-hover:text-rose-700 transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/orders" className="text-gray-600">
              <Package size={22} />
            </Link>
            <div className="relative">
              <ShoppingBag size={22} className="text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-white border-b border-rose-100 px-4 py-6 space-y-4"
        >
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-800">Home</Link>
          <a href="/#products" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-800">Shop</a>
          <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-800">{t.orders}</Link>
          <button
            onClick={() => {
              setLang(lang === 'en' ? 'vi' : 'en');
              setIsMenuOpen(false);
            }}
            className="flex items-center space-x-2 text-lg font-medium text-gray-800"
          >
            <Globe size={20} />
            <span>{t.language}: {lang.toUpperCase()}</span>
          </button>
        </motion.div>
      )}
    </nav>
  );
}
