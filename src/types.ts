export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export type Language = 'en' | 'vi';

export interface Translation {
  heroTitle: string;
  heroSubtitle: string;
  shopNow: string;
  featuredProducts: string;
  categories: string;
  addToCart: string;
  cart: string;
  language: string;
  footerText: string;
  all: string;
  skincare: string;
  makeup: string;
  fragrance: string;
  productDetail: string;
  orders: string;
  orderHistory: string;
  orderId: string;
  status: string;
  total: string;
  date: string;
  testimonials: string;
  benefits: string;
  organic: string;
  crueltyFree: string;
  fastShipping: string;
  backToShop: string;
  relatedProducts: string;
  buyNow: string;
  noOrders: string;
  processing: string;
  shipped: string;
  delivered: string;
  findStore: string;
  storeLocator: string;
  aiStudio: string;
  generateLook: string;
  promptPlaceholder: string;
  generate: string;
  nearbyStores: string;
}
