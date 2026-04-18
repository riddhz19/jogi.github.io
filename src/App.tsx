import { motion } from 'motion/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, Footer, VisitorCounter } from './components/Layout';
import { MenuSection } from './components/Menu';
import { ReviewSlider } from './components/Reviews';
import { ContactSection } from './components/Contact';
import { AdminPanel } from './components/AdminPanel';
import { FOOD_ITEMS, REVIEWS } from './constants';
import { CartProvider } from './CartContext';
import { SuggestionsChat } from './components/SuggestionsChat';

const CustomerView = () => (
  <div className="min-h-screen font-sans bg-paper">
    <Navbar />
    <main className="pt-[72px]">
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hero-gradient text-white p-8 md:p-12 rounded-[32px] shadow-lg flex flex-col justify-center min-h-[400px] lg:col-span-2"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 uppercase tracking-tighter">
            Authentic Surati Taste <br/> Delivered Fresh!
          </h1>
          <p className="text-lg opacity-90 mb-10 font-sans max-w-xl">
            The legendary taste of Jogi's Khaman now at your doorstep. Soft, spongy, perfectly spiced, and prepared with generations-old recipes.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a 
              href="#menu" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-secondary text-ink px-10 py-4 rounded-2xl font-bold border-none shadow-xl text-center text-lg inline-block transition-all hover:bg-white"
            >
              EXPLORE MENU
            </motion.a>
            <VisitorCounter />
          </div>
        </motion.div>

        <div className="flex flex-col gap-6">
          <div className="bg-white p-8 rounded-[32px] border border-dashed border-primary/40 flex flex-col justify-center gap-3 shadow-md flex-1">
              <div className="text-2xl">⚡</div>
              <div className="font-extrabold text-xl text-ink uppercase tracking-tight">Today's Special!</div>
              <p className="text-ink/60 leading-relaxed italic">"Buy 2kg Nylon Khaman and get 250g Fried Mirchi Free! Offer valid till stocks last."</p>
          </div>
          
          <div className="bg-primary text-white p-8 rounded-[32px] shadow-md flex-1 flex flex-col justify-center gap-2">
              <div className="text-sm font-bold uppercase tracking-[0.2em] opacity-80">Heritage Since</div>
              <div className="text-5xl font-extrabold">2023</div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-60">Serving True Surati Flavors</p>
          </div>
        </div>
      </section>

      <MenuSection items={FOOD_ITEMS} />
      
      <section className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
         <ReviewSlider reviews={REVIEWS} />
         <ContactSection />
      </section>
    </main>
    <Footer />
    <SuggestionsChat />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<CustomerView />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
