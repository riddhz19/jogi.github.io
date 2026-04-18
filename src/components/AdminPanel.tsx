import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ShoppingBag, Clock, CheckCircle2, XCircle, Trash2, Package, User, MapPin } from 'lucide-react';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customerName: string;
  address: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'preparing' | 'delivered' | 'cancelled';
  createdAt: any;
}

export const AdminPanel = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'orders'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log("Fetched orders count:", snapshot.size);
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const deleteOrder = async (orderId: string) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await deleteDoc(doc(db, 'orders', orderId));
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  const getStatusStyle = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'preparing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-paper p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-primary font-bold uppercase tracking-[0.2em] text-[10px]">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              Live Dashboard
            </div>
            <h1 className="text-4xl font-extrabold text-ink uppercase tracking-tight">Admin Orders</h1>
            <p className="font-serif italic text-ink/40 mt-1">Manage your fresh Surati deliveries</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-[24px] border border-ink/5 shadow-sm">
             <div className="text-3xl font-extrabold text-primary">{orders.length}</div>
             <div className="text-[10px] font-bold text-ink/40 uppercase tracking-widest mt-1">Total Orders Today</div>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="text-primary">
              <Package size={48} />
            </motion.div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[40px] border border-dashed border-ink/10">
            <ShoppingBag className="mx-auto text-ink/10 mb-4" size={48} />
            <p className="text-xl text-ink/40 font-serif italic">No orders received yet today.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {orders.map((order) => (
                <motion.div
                  layout
                  key={order.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[40px] border border-ink/5 shadow-sm overflow-hidden flex flex-col md:flex-row"
                >
                  <div className="p-8 flex-1 border-b md:border-b-0 md:border-r border-ink/5">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </div>
                      <div className="text-ink/20 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest">
                         <Clock size={12} />
                         {order.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || 'Just now'}
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-paper rounded-xl flex items-center justify-center text-primary">
                            <User size={20} />
                         </div>
                         <div>
                            <div className="text-xs font-bold text-ink/40 uppercase tracking-widest leading-none mb-1">Customer</div>
                            <div className="text-lg font-bold text-ink">{order.customerName}</div>
                         </div>
                       </div>
                       <div className="flex items-start gap-3">
                         <div className="w-10 h-10 bg-paper rounded-xl flex items-center justify-center text-primary shrink-0">
                            <MapPin size={20} />
                         </div>
                         <div>
                            <div className="text-xs font-bold text-ink/40 uppercase tracking-widest leading-none mb-1">Delivery Address</div>
                            <div className="text-sm text-ink leading-relaxed font-serif italic">{order.address}</div>
                         </div>
                       </div>
                    </div>

                    <div className="space-y-2 pt-6 border-t border-ink/5">
                       <div className="text-[10px] font-bold text-ink/20 uppercase tracking-[0.2em] mb-3">Order Details</div>
                       {order.items.map((item, id) => (
                         <div key={id} className="flex justify-between items-center text-sm">
                            <span className="text-ink/60 font-medium">
                               <span className="font-bold text-ink">{item.quantity}kg</span> × {item.name}
                            </span>
                            <span className="font-bold text-ink/80">£{item.price * item.quantity}</span>
                         </div>
                       ))}
                       <div className="flex justify-between items-center pt-4 mt-2 border-t border-ink/5">
                          <span className="text-sm font-bold text-ink uppercase tracking-tight">Total Payment</span>
                          <span className="text-2xl font-extrabold text-primary">£{order.totalPrice}</span>
                       </div>
                    </div>
                  </div>

                  {/* Admin Actions */}
                  <div className="p-8 bg-paper/30 w-full md:w-[280px] flex flex-col gap-3 justify-center">
                    <h4 className="text-[10px] font-bold text-ink/30 uppercase tracking-[0.3em] mb-2 text-center">Execution Control</h4>
                    
                    <button 
                      onClick={() => updateStatus(order.id, 'preparing')}
                      className="flex items-center justify-center gap-2 w-full py-4 bg-white border border-ink/5 rounded-2xl text-xs font-bold uppercase tracking-widest text-ink hover:bg-blue-50 hover:text-blue-600 transition-all text-center"
                    >
                      <Package size={16} /> Prepare
                    </button>
                    
                    <button 
                      onClick={() => updateStatus(order.id, 'delivered')}
                      className="flex items-center justify-center gap-2 w-full py-4 bg-white border border-ink/5 rounded-2xl text-xs font-bold uppercase tracking-widest text-ink hover:bg-green-50 hover:text-green-600 transition-all text-center"
                    >
                      <CheckCircle2 size={16} /> Deliver
                    </button>

                    <button 
                      onClick={() => updateStatus(order.id, 'cancelled')}
                      className="flex items-center justify-center gap-2 w-full py-4 bg-white border border-ink/5 rounded-2xl text-xs font-bold uppercase tracking-widest text-ink hover:bg-red-50 hover:text-red-600 transition-all text-center"
                    >
                      <XCircle size={16} /> Cancel
                    </button>

                    <button 
                      onClick={() => deleteOrder(order.id)}
                      className="flex items-center justify-center gap-2 w-full py-4 text-xs font-bold uppercase tracking-widest text-ink/20 hover:text-red-500 transition-all text-center mt-4"
                    >
                      <Trash2 size={16} /> Archive Order
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};
