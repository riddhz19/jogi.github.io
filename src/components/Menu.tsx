import { motion, AnimatePresence } from 'motion/react';
import { FoodItem } from '../types';
import { ShoppingCart, Search, Filter, X, Info, Plus, Minus, Check } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useCart } from '../CartContext';

interface FoodModalProps {
  item: FoodItem;
  isOpen: boolean;
  onClose: () => void;
}

const FoodModal = ({ item, isOpen, onClose }: FoodModalProps) => {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(item, Math.max(1, qty));
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-white rounded-[40px] overflow-hidden shadow-2xl z-[101] border border-ink/5"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-paper rounded-full hover:bg-secondary transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div className="h-56 md:h-64 overflow-hidden relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
            </div>
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                   <h2 className="text-2xl md:text-3xl font-extrabold text-ink uppercase tracking-tight leading-none mb-2">{item.name}</h2>
                   <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
                </div>
                <div className="text-xl md:text-2xl font-extrabold text-[#2D9B2D]">£{item.pricePerKg}/kg</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-ink/30">
                    <Info size={12} /> Description
                  </h4>
                  <p className="text-sm text-ink/70 leading-relaxed italic">{item.description}</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Ingredients</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.ingredients.map((ing, idx) => (
                      <span key={idx} className="bg-paper border border-ink/5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-ink/60">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center gap-4 bg-paper p-4 rounded-3xl">
                 <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl shadow-sm border border-ink/5">
                    <button 
                      onClick={() => setQty(Math.max(1, qty - 0.5))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-paper rounded-lg transition-colors text-ink"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-lg font-extrabold text-ink min-w-[50px] text-center">{qty}kg</span>
                    <button 
                      onClick={() => setQty(qty + 0.5)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-paper rounded-lg transition-colors text-ink"
                    >
                      <Plus size={16} />
                    </button>
                 </div>
                 
                 <button 
                    onClick={handleAdd}
                    className={`flex-1 flex items-center justify-center gap-2 h-12 rounded-2xl font-extrabold text-xs uppercase tracking-widest shadow-lg transition-all ${
                      added ? 'bg-[#2D9B2D] text-white shadow-[#2D9B2D]/20' : 'bg-primary text-white shadow-primary/20 hover:shadow-primary/40'
                    }`}
                 >
                   {added ? (
                     <><Check size={18} /> ADDED TO BASKET</>
                   ) : (
                     <><ShoppingCart size={18} /> ADD £{item.pricePerKg * qty}</>
                   )}
                 </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface FoodCardProps {
  item: FoodItem;
  onClick: () => void;
}

export const FoodCard = ({ item, onClick }: FoodCardProps) => {
  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-ink/5 flex p-4 gap-5 group items-center cursor-pointer"
      onClick={onClick}
    >
      <div className="w-[80px] h-[80px] bg-secondary/10 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center relative">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
           <Search size={20} className="text-white drop-shadow-md" />
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="text-[15px] font-bold text-ink truncate pr-2">{item.name}</h3>
        </div>
        
        <p className="text-[11px] text-ink/50 mb-2 line-clamp-2 leading-snug">{item.description}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-extrabold text-[#2D9B2D]">£{item.pricePerKg}/kg</span>
          <motion.button 
             whileTap={{ scale: 0.9 }}
             onClick={(e) => {
               e.stopPropagation();
               // Open order logic
             }}
             className="text-primary hover:opacity-70 transition-opacity bg-primary/5 p-2 rounded-lg"
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export const MenuSection = ({ items }: { items: FoodItem[] }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);

  const categories = useMemo(() => ['All', ...Array.from(new Set(items.map(i => i.category)))], [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.ingredients.some(ing => ing.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, search, activeCategory]);

  return (
    <section id="menu" className="py-20 px-8 max-w-7xl mx-auto bg-white rounded-[48px] my-12 border border-ink/5 shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-ink uppercase tracking-tight">Our Signature Menu</h2>
          <div className="h-1.5 w-12 bg-secondary mt-1 rounded-full"></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
          {/* Search Bar - Vibrant Style */}
          <div className="relative w-full sm:w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" size={16} />
            <input 
              type="text" 
              placeholder="Search dishes by name or ingredients..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#F9F9F9] border border-ink/5 rounded-[20px] focus:outline-none focus:ring-1 focus:ring-primary text-sm transition-all"
            />
          </div>

          {/* Category Filters - Vibrant Style */}
          <div className="flex gap-2 overflow-x-auto pb-1 max-w-full scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-[12px] font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary text-white' 
                    : 'bg-[#F0F0F0] text-ink/60 hover:bg-[#E5E5E5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map(item => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <FoodCard item={item} onClick={() => setSelectedItem(item)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {selectedItem && (
        <FoodModal 
          item={selectedItem} 
          isOpen={selectedItem !== null} 
          onClose={() => setSelectedItem(null)} 
        />
      )}

      {filteredItems.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-ink/20">
          <p className="text-xl text-ink/40 font-serif italic">No items found matching your search.</p>
        </div>
      )}
    </section>
  );
};
