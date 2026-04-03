import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Translation } from '../types';
import HeroBokehCanvas from './hero-bokeh-canvas';

interface HeroProps {
  t: Translation;
}

export default function Hero({ t }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Bokeh Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-rose-50">
        <HeroBokehCanvas />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center space-x-2 bg-rose-700/10 backdrop-blur-md px-4 py-2 rounded-full text-rose-700 text-sm font-bold mb-6 border border-amber-300/50">
              <Sparkles size={16} />
              <span>New Collection 2026</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight mb-6">
              {t.heroTitle}
            </h1>
            <p className="text-lg text-gray-700 mb-10 max-w-lg leading-relaxed font-medium">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-rose-700 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-rose-300 flex items-center space-x-2 hover:bg-rose-800 transition-colors"
              >
                <span>{t.shopNow}</span>
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/80 backdrop-blur-md text-gray-900 border-2 border-white px-8 py-4 rounded-full font-bold hover:border-rose-200 transition-all shadow-sm"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/50 backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop"
                alt="Cosmetics Hero"
                width={1000}
                height={1000}
                fetchPriority="high"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-rose-50"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-rose-700 rounded-full flex items-center justify-center text-white">
                  <Sparkles size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">100% Organic</p>
                  <p className="text-xs text-gray-500">Natural Ingredients</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
