import { motion } from 'motion/react';
import { Translation } from '../types';
import { Package, Truck, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface OrdersProps {
  t: Translation;
}

export default function Orders({ t }: OrdersProps) {
  // Mock orders
  const orders = [
    {
      id: "GLW-9283-X",
      date: "2026-03-28",
      total: 128.50,
      status: "delivered",
      items: ["Rose Glow Serum", "Velvet Matte Lipstick"],
      icon: <CheckCircle className="text-green-500" />
    },
    {
      id: "GLW-1042-Y",
      date: "2026-04-01",
      total: 45.00,
      status: "shipped",
      items: ["Midnight Jasmine Perfume"],
      icon: <Truck className="text-blue-500" />
    },
    {
      id: "GLW-3310-Z",
      date: "2026-04-03",
      total: 52.00,
      status: "processing",
      items: ["Vitamin C Brightener"],
      icon: <Clock className="text-yellow-500" />
    }
  ];

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'processing': return t.processing;
      case 'shipped': return t.shipped;
      case 'delivered': return t.delivered;
      default: return status;
    }
  };

  return (
    <div className="pt-32 pb-20 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-black text-gray-900 mb-2">{t.orderHistory}</h1>
          <div className="h-1.5 w-20 bg-rose-700 rounded-full" />
        </motion.div>

        {orders.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl shadow-sm text-center border border-rose-50">
            <Package size={64} className="mx-auto text-rose-200 mb-6" />
            <p className="text-gray-500 text-lg mb-8">{t.noOrders}</p>
            <Link
              to="/"
              className="bg-rose-700 text-white px-8 py-4 rounded-full font-bold hover:bg-rose-800 transition-colors inline-block"
            >
              {t.shopNow}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-8 rounded-3xl shadow-sm border border-rose-50 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                      {order.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{t.status}</p>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                        order.status === 'shipped' ? 'bg-blue-50 text-blue-600' :
                        'bg-yellow-50 text-yellow-600'
                      }`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                    <div className="text-right min-w-[100px]">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{t.total}</p>
                      <p className="text-lg font-black text-gray-900">${order.total.toFixed(2)}</p>
                    </div>
                    <button className="p-2 hover:bg-rose-50 rounded-full text-rose-700 transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-50">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Items</p>
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item, i) => (
                      <span key={i} className="text-xs font-medium bg-gray-50 text-gray-600 px-3 py-1 rounded-lg">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
