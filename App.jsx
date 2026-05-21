import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [darkMode]);

  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <CartProvider>
      <Router>
        <div className="app" style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Animated Background Blobs */}
          <div className="bg-blob" style={{ top: '10%', left: '-10%' }} />
          <div className="bg-blob-2" style={{ bottom: '10%', right: '-10%' }} />
          <div className="bg-blob" style={{ top: '50%', right: '20%', width: '400px', height: '400px' }} />
          
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <motion.div {...pageTransition} transition={{ duration: 0.5 }}>
                  <Home />
                </motion.div>
              } />
              <Route path="/product/:id" element={
                <motion.div {...pageTransition} transition={{ duration: 0.5 }}>
                  <ProductDetails />
                </motion.div>
              } />
              <Route path="/cart" element={
                <motion.div {...pageTransition} transition={{ duration: 0.5 }}>
                  <Cart />
                </motion.div>
              } />
              <Route path="/checkout" element={
                <motion.div {...pageTransition} transition={{ duration: 0.5 }}>
                  <Checkout />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;