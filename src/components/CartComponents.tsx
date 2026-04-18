import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBasket, X, Trash2, Plus, Minus, User, MapPin, CheckCircle2, Loader2 } from 'lucide-react';
import { useCart } from '../CartContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export const UserProfileForm = () => {
  const { user, updateUser } = useCart();
  const [isEditing, setIsEditing] = useState(!user.name);
  const [formData, setFormData] = useState(user);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    setIsEditing(false);
  };

  if (!isEditing && user.name) {
    return (
      <div className="bg-paper p-4 rounded-2xl border border-ink/5 flex justify-between items-center group">
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-ink">{user.name}</p>
            <p className="text-[10px] text-ink/40 truncate max-w-[150px]">{user.address}</p>
          </div>
        </div>
        <button 
          onClick={() => setIsEditing(true)}
          className="text-[10px] font-bold text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Edit
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded-2xl border border-primary/20 shadow-sm">
      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40 ml-1">Your Name</label>
        <input 
          required
          type="text" 
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-paper px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-transparent"
          placeholder="Enter name"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40 ml-1">Delivery Address</label>
        <textarea 
          required
          value={formData.address}
          onChange={e => setFormData({ ...formData, address: e.target.value })}
          className="w-full bg-paper px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-transparent min-h-[60px]"
          placeholder="Enter full address"
        />
      </div>
      <button 
        type="submit"
        className="w-full bg-primary text-white py-2 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-primary/90 transition-all"
      >
        Save Details
      </button>
    </form>
  );
};

export const CartDrawer = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart, user } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user.name || !user.address) {
      alert('Please provide your name and address first!');
      return;
    }

    setIsPlacing(true);
    try {
      await addDoc(collection(db, 'orders'), {
        customerName: user.name,
        address: user.address,
        items: cart.map(item => ({
          name: item.foodItem.name,
          quantity: item.quantity,
          price: item.foodItem.pricePerKg
        })),
        totalPrice: totalPrice,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      console.log("Order saved to Firestore successfully");
      setOrderPlaced(true);
      setTimeout(() => {
        setOrderPlaced(false);
        clearCart();
        onClose();
      }, 3000);
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please check your connection.");
    } finally {
      setIsPlacing(false);
    }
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
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-ink/5 flex justify-between items-center bg-paper">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary shadow-sm">
                   <ShoppingBasket size={24} />
                 </div>
                 <div>
                   <h2 className="text-xl font-extrabold text-ink uppercase tracking-tight">Your Basket</h2>
                   <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Surati Jogi's Khaman</p>
                 </div>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                 <X size={24} className="text-ink" />
               </button>
            </div>

            {orderPlaced ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-[#2D9B2D]/10 text-[#2D9B2D] rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h3 className="text-2xl font-extrabold text-ink uppercase tracking-tight mb-2">Order Received!</h3>
                <p className="text-ink/60 font-serif italic text-lg leading-relaxed">
                  "Thank you {user.name}! We're preparing your fresh Surati treats. They'll be on their way to {user.address} soon."
                </p>
              </div>
            ) : (
              <>
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                  
                  {/* User Section */}
                  <section>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40 mb-4 flex items-center gap-2">
                      <User size={12} /> Delivery Information
                    </h4>
                    <UserProfileForm />
                  </section>

                  {/* Items Section */}
                  <section className="space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40 mb-4 flex items-center gap-2">
                       <ShoppingBasket size={12} /> Items in Cart
                    </h4>
                    
                    {cart.length === 0 ? (
                      <div className="text-center py-12 bg-paper rounded-[32px] border border-dashed border-ink/10">
                        <p className="text-ink/30 italic font-serif">Your basket is feeling light...</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cart.map(item => (
                          <div key={item.foodItem.id} className="flex gap-4 p-3 bg-white rounded-2xl border border-ink/5 shadow-sm group">
                            <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-paper">
                              <img src={item.foodItem.image} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div className="flex justify-between items-start">
                                <h5 className="text-sm font-bold text-ink truncate pr-4">{item.foodItem.name}</h5>
                                <button 
                                  onClick={() => removeFromCart(item.foodItem.id)}
                                  className="text-ink/20 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <div className="flex justify-between items-end">
                                <div className="flex items-center gap-3 bg-paper px-2 py-1 rounded-lg">
                                  <button 
                                    onClick={() => updateQuantity(item.foodItem.id, Math.max(1, item.quantity - 0.5))}
                                    className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                                  >
                                    <Minus size={12} />
                                  </button>
                                  <span className="text-xs font-bold text-ink w-8 text-center">{item.quantity}kg</span>
                                  <button 
                                    onClick={() => updateQuantity(item.foodItem.id, item.quantity + 0.5)}
                                    className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                                  >
                                    <Plus size={12} />
                                  </button>
                                </div>
                                <span className="text-sm font-bold text-[#2D9B2D]">£{item.foodItem.pricePerKg * item.quantity}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>

                {/* Footer Section */}
                <div className="p-6 bg-paper border-t border-ink/5 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[14px] font-extrabold text-ink uppercase tracking-widest">Total Amount</span>
                    <span className="text-3xl font-extrabold text-primary tracking-tighter">£{totalPrice}</span>
                  </div>
                  <button 
                    disabled={cart.length === 0 || isPlacing}
                    onClick={handlePlaceOrder}
                    className="w-full h-16 bg-primary text-white rounded-2xl font-extrabold text-lg uppercase tracking-tight shadow-lg shadow-primary/20 hover:shadow-primary/40 disabled:opacity-30 disabled:shadow-none transition-all flex items-center justify-center gap-3 group"
                  >
                    {isPlacing ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        PLACE ORDER NOW
                        <CheckCircle2 className="group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] font-bold text-ink/30 uppercase tracking-[0.2em] mt-4">Fastest Delivery in Surat Within 45 Mins</p>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
