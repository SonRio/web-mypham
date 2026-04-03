import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Orders from './pages/Orders';
import { translations } from './translations';
import { Language, Product } from './types';

// ScrollToTop component to reset scroll on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [cart, setCart] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const t = translations[lang];

  const handleAddToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar lang={lang} setLang={setLang} t={t} cartCount={cart.length} />
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  t={t} 
                  activeCategory={activeCategory} 
                  setActiveCategory={setActiveCategory} 
                  onAddToCart={handleAddToCart} 
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProductDetail 
                  t={t} 
                  onAddToCart={handleAddToCart} 
                />
              } 
            />
            <Route 
              path="/orders" 
              element={<Orders t={t} />} 
            />
          </Routes>
        </main>

        <Footer t={t} />
      </div>
    </Router>
  );
}
