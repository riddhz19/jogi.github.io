import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBasket, Phone, Mail, MapPin, Menu, X, Facebook, Twitter, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import { CartDrawer } from './CartComponents';
import { doc, onSnapshot, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../lib/firebase';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart } = useCart();

  const totalItemsCount = cart.length;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-theme py-2' : 'bg-white py-4'} border-b-3 border-secondary h-[72px] flex items-center`}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 w-full flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center text-secondary border-2 border-secondary relative overflow-hidden">
               <div className="w-3.5 h-3.5 bg-secondary rounded-sm rotate-45" />
            </div>
            <span className="text-lg md:text-xl font-sans font-extrabold text-primary uppercase tracking-tighter">Surati Jogi's</span>
          </motion.div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center uppercase text-[14px] font-bold tracking-tight text-ink">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-primary transition-colors">{link.name}</a>
            ))}
            
            <div className="flex gap-4 items-center pl-4 border-l border-ink/5">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="relative w-10 h-10 bg-paper rounded-xl flex items-center justify-center text-ink hover:bg-secondary hover:text-ink transition-all shadow-sm group"
              >
                <ShoppingBasket size={20} />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in">
                    {totalItemsCount}
                  </span>
                )}
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-secondary text-ink px-6 py-2 rounded-xl font-bold border-none shadow-sm hover:shadow-md transition-all h-10 flex items-center"
              >
                ORDER NOW
              </motion.button>
            </div>
          </nav>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-ink"
            >
              <ShoppingBasket size={24} />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {totalItemsCount}
                </span>
              )}
            </button>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-ink"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-[72px] left-0 right-0 bg-white shadow-xl border-b border-ink/5 p-6 flex flex-col gap-4 md:hidden z-40"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-extrabold text-ink uppercase tracking-tight py-2 border-b border-paper last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="bg-primary text-white py-4 rounded-2xl font-extrabold uppercase mt-2"
              >
                 View Cart ({totalItemsCount})
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-ink text-white py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-extrabold mb-4 text-secondary uppercase tracking-tight">Surati Jogi's</h3>
          <p className="opacity-70 mb-6 font-sans text-sm leading-relaxed max-w-xs">
            Bringing the authentic flavors of Surat to your plate. Our recipes are generational secrets, crafted with love and fresh ingredients.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center hover:bg-secondary hover:text-ink cursor-pointer transition-all text-sm font-bold">f</div>
            <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center hover:bg-secondary hover:text-ink cursor-pointer transition-all text-sm font-bold">ig</div>
          </div>
        </div>
        
        <div>
          <h4 className="text-secondary text-[14px] font-extrabold mb-6 uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-3 opacity-70 font-sans text-sm">
            <li><a href="#home" className="hover:text-secondary transition-all">Home</a></li>
            <li><a href="#menu" className="hover:text-secondary transition-all">Menu</a></li>
            <li><a href="#reviews" className="hover:text-secondary transition-all">Reviews</a></li>
            <li><a href="#contact" className="hover:text-secondary transition-all">Contact Us</a></li>
            <li><a href="/admin" className="text-secondary/50 hover:text-secondary transition-all font-bold">Admin Panel</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-secondary text-[14px] font-extrabold mb-6 uppercase tracking-widest">Connect</h4>
          <ul className="space-y-4 text-sm opacity-70">
            <li className="flex gap-3 items-center">
              <Phone size={16} className="text-secondary" />
              <span>+44 75003 07127</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={16} className="text-secondary" />
              <span>StreetFood@suratijogikhaman.com</span>
            </li>
            <li className="flex gap-3 items-start">
              <MapPin size={16} className="text-secondary mt-1 shrink-0" />
              <span>71, Brampton Grove, HA3 8LE, Harrow, London, UK</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-[12px] opacity-40 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Surati Jogi's Khaman. All rights reserved.
      </div>
    </footer>
  );
};

export const VisitorCounter = () => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const statsRef = doc(db, 'stats', 'visitors');

    // 1. Listen for real-time count
    const unsubscribe = onSnapshot(statsRef, (doc) => {
      if (doc.exists()) {
        setCount(doc.data().visitorCount);
      } else {
        setCount(0);
      }
    });

    // 2. Track unique visit for this device today
    const trackVisit = async () => {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const lastVisit = localStorage.getItem('last_visit_date');

      if (lastVisit !== today) {
        try {
          const docSnap = await getDoc(statsRef);
          if (!docSnap.exists()) {
            await setDoc(statsRef, { visitorCount: 1 });
          } else {
            await updateDoc(statsRef, { visitorCount: increment(1) });
          }
          localStorage.setItem('last_visit_date', today);
        } catch (err) {
          console.error("Failed to update visitor count:", err);
        }
      }
    };

    trackVisit();

    return () => unsubscribe();
  }, []);

  return (
    <div className="visitor-box bg-white px-5 py-4 rounded-2xl border border-ink/5 flex items-center gap-4 shadow-sm">
      <span className="text-2xl">👀</span>
       <div className="flex flex-col">
          <span className="text-xl font-bold text-primary leading-none">
            {count === null ? '...' : count.toLocaleString()}
          </span>
          <span className="text-[11px] font-bold text-ink/40 uppercase tracking-tight">Foodies visited today</span>
       </div>
    </div>
  );
};
