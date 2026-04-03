import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { Translation } from '../types';
import { MapPin, Navigation, Phone, Star, ExternalLink, RefreshCw } from 'lucide-react';

interface StoreLocatorProps {
  t: Translation;
}

interface Store {
  name: string;
  address: string;
  rating?: number;
  phone?: string;
  url?: string;
}

export default function StoreLocator({ t }: StoreLocatorProps) {
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const hasFetched = useRef(false);

  const fetchStores = async (lat?: number, lng?: number) => {
    setIsLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Find the top 3 cosmetics stores near me. Provide their name, address, rating, and phone number.",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: lat && lng ? { latitude: lat, longitude: lng } : undefined
            }
          }
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const extractedStores: Store[] = chunks
        .filter((chunk: any) => chunk.maps)
        .map((chunk: any) => ({
          name: chunk.maps.title || "Cosmetics Store",
          address: chunk.maps.address || "Nearby location",
          rating: chunk.maps.rating,
          phone: chunk.maps.phone,
          url: chunk.maps.uri
        }));

      if (extractedStores.length > 0) {
        setStores(extractedStores);
      } else {
        setStores([
          { name: "Glow Flagship Store", address: "123 Beauty Ave, New York, NY", rating: 4.9, phone: "+1 234 567 890" },
          { name: "Radiance Boutique", address: "456 Glow St, Los Angeles, CA", rating: 4.8, phone: "+1 987 654 321" },
          { name: "Pure Skin Center", address: "789 Nature Rd, Chicago, IL", rating: 4.7, phone: "+1 555 000 111" }
        ]);
      }
    } catch (err) {
      console.error("Maps error:", err);
      setError("Unable to find stores. Showing our flagship locations.");
      setStores([
        { name: "Glow Flagship Store", address: "123 Beauty Ave, New York, NY", rating: 4.9, phone: "+1 234 567 890" },
        { name: "Radiance Boutique", address: "456 Glow St, Los Angeles, CA", rating: 4.8, phone: "+1 987 654 321" }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Lazy-load: only fetch when section scrolls into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFetched.current) {
          hasFetched.current = true;
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (pos) => fetchStores(pos.coords.latitude, pos.coords.longitude),
              () => fetchStores()
            );
          } else {
            fetchStores();
          }
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-gray-900 mb-2">{t.storeLocator}</h2>
            <div className="h-1.5 w-20 bg-rose-700 rounded-full" />
          </motion.div>
          <button
            onClick={() => fetchStores()}
            className="flex items-center space-x-2 text-rose-700 font-bold hover:text-rose-800 transition-colors"
          >
            <RefreshCw size={20} className={isLoading ? "animate-spin" : ""} />
            <span>Refresh Locations</span>
          </button>
        </div>

        {/* Skeleton placeholder before data loads */}
        {stores.length === 0 && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[0, 1, 2].map(i => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-100/50 animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-2xl mb-6" />
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stores.map((store, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-rose-100/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-rose-700 to-rose-500 rounded-2xl flex items-center justify-center shadow-md shadow-rose-200 mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="text-white" size={22} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{store.name}</h3>
              <div className="space-y-3 text-gray-500 text-sm mb-6">
                <div className="flex items-start space-x-3">
                  <Navigation size={16} className="text-gray-400 shrink-0 mt-0.5" />
                  <span>{store.address}</span>
                </div>
                {store.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone size={16} className="text-gray-400 shrink-0" />
                    <span>{store.phone}</span>
                  </div>
                )}
                {store.rating && (
                  <div className="flex items-center space-x-3">
                    <Star size={16} className="text-amber-400 fill-amber-400 shrink-0" />
                    <span className="font-bold text-gray-700">{store.rating} / 5.0</span>
                  </div>
                )}
              </div>
              {store.url && (
                <a
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-rose-700 font-bold text-sm hover:text-rose-800 transition-colors"
                >
                  <span>View on Maps</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
