import { Heart, Instagram, Twitter, Facebook } from 'lucide-react';
import { Translation } from '../types';

interface FooterProps {
  t: Translation;
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-[#FFF8F0] pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <span className="text-3xl font-black tracking-tighter text-rose-700 mb-6 block">GLOW.</span>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              Elevating your beauty routine with science-backed products and natural ingredients. We believe in beauty that radiates from within.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-rose-700 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-rose-700 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-rose-700 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-rose-700 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-rose-700 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-rose-700 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-rose-700 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
          {t.footerText}
        </div>
      </div>
    </footer>
  );
}
