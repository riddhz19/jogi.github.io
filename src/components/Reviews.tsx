import { motion, AnimatePresence } from 'motion/react';
import { Review } from '../types';
import { Quote, ChevronLeft, ChevronRight, Star, Clock, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

const AVATAR_COLORS = [
  'bg-primary text-white',
  'bg-secondary text-ink',
  'bg-ink text-white',
  'bg-[#2D9B2D] text-white',
  'bg-orange-500 text-white',
  'bg-amber-600 text-white'
];

const getAvatarColor = (name: string) => {
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
};

export const ReviewSlider = ({ reviews: initialReviews }: { reviews: Review[] }) => {
  const [liveSuggestions, setLiveSuggestions] = useState<any[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'suggestions'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setLiveSuggestions(msgs);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section id="reviews" className="bg-white p-8 md:p-12 rounded-[48px] border border-ink/5 shadow-sm h-[600px] flex flex-col relative overflow-hidden">
      <div className="mb-10 flex-shrink-0">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/30 mb-2">Guest Stories</h4>
        <h2 className="text-3xl font-serif italic text-ink">Shared Experiences</h2>
      </div>

      <div className="space-y-10 flex-1 overflow-y-auto pr-4 custom-scrollbar">
        <AnimatePresence mode="popLayout" initial={false}>
          {liveSuggestions.length > 0 ? (
            liveSuggestions.map((msg, index) => (
              <motion.div 
                layout
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative pl-8 border-l border-ink/5 group"
              >
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-paper border border-ink/10 rounded-full group-first:bg-primary" />
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-bold text-ink uppercase tracking-wider">{msg.userName}</span>
                  <span className="w-1 h-1 bg-ink/10 rounded-full" />
                  <span className="text-[9px] font-medium text-ink/30 uppercase tracking-widest">Community Voice</span>
                </div>

                <p className="text-lg font-serif italic leading-relaxed text-ink/80 max-w-md">
                  "{msg.text}"
                </p>
                
                {index === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 inline-block"
                  >
                    <span className="text-[9px] font-black text-primary uppercase tracking-tighter bg-primary/5 px-2 py-1 rounded">Just Shared</span>
                  </motion.div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center opacity-20 italic font-serif text-xl">
               Listening for recent stories...
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 pt-8 border-t border-ink/5 flex items-center justify-between">
         <p className="text-[10px] font-medium text-ink/40 italic">Live feed from our global community</p>
         <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-ink/20">Connected</span>
         </div>
      </div>
    </section>
  );
};
