import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, User, MessageCircle, Clock } from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useCart } from '../CartContext';

interface Suggestion {
  id: string;
  text: string;
  userName: string;
  userId: string;
  createdAt: any;
}

export const SuggestionsChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Suggestion[]>([]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { user } = useCart();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'suggestions'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Suggestion[];
      // Sort locally to handle the desc order for UI
      setMessages(msgs.reverse());
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;

    if (!user.name) {
      alert('Please set your name in the basket profile first to share your experience!');
      return;
    }

    setIsSending(true);
    const textToSend = inputText.trim();
    setInputText(''); // Clear input immediately (optimistic)
    
    try {
      await addDoc(collection(db, 'suggestions'), {
        text: textToSend,
        userName: user.name,
        userId: user.name + '_legacy',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error sending message:", error);
      setInputText(textToSend); // Restore text if sending failed
      alert("Failed to send. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Launcher Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[60] w-14 h-14 bg-primary text-secondary rounded-full shadow-2xl flex items-center justify-center hover:bg-ink transition-all border-4 border-white"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && messages.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
            {messages.length}
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 z-[60] w-[90%] max-w-[360px] h-[500px] bg-white rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden border border-ink/5"
          >
            {/* Header */}
            <div className="p-5 bg-ink text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-ink text-xl">
                  🥣
                </div>
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-tight">Experience Wall</h3>
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">Live from foodies</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="opacity-50 hover:opacity-100 transition-opacity">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide bg-paper/30"
            >
              <div className="text-center mb-6">
                <span className="text-[10px] font-bold text-ink/20 uppercase tracking-[0.2em] bg-paper px-3 py-1 rounded-full">
                  Today's Vibes
                </span>
              </div>

              {messages.length === 0 ? (
                <div className="text-center py-20 opacity-30 italic font-serif">
                   Be the first to share your experience!
                </div>
              ) : (
                messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col gap-1 ${msg.userName === user.name ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-2 mb-1 px-1">
                       <span className="text-[10px] font-bold text-ink/40 uppercase tracking-tight">{msg.userName}</span>
                    </div>
                    <div 
                      className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.userName === user.name 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-white text-ink border border-ink/5 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-ink/5">
              {!user.name ? (
                <div className="bg-paper p-3 rounded-xl text-[11px] font-bold text-ink/40 text-center uppercase tracking-tight">
                  Please set your name in the basket to chat
                </div>
              ) : (
                <form onSubmit={handleSend} className="flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Share your experience..."
                    className="flex-1 bg-paper px-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    disabled={!inputText.trim() || isSending}
                    type="submit"
                    className="w-12 h-12 bg-secondary text-ink rounded-2xl flex items-center justify-center shadow-md disabled:opacity-50 transition-all hover:bg-gold"
                  >
                    <Send size={18} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
