import { motion } from 'motion/react';
import { Phone, Mail, MapPin, ExternalLink, Clock } from 'lucide-react';

export const ContactSection = () => {
  return (
    <section id="contact" className="contact-card bg-ink text-white p-8 rounded-[32px] font-sans">
      <h4 className="text-secondary text-[14px] font-extrabold mb-6 uppercase tracking-widest">Get in Touch</h4>
      <div className="space-y-4 text-sm">
        <div className="contact-row flex items-center gap-3 opacity-80">
          <MapPin size={16} className="text-secondary" />
          <span>71, Brampton Grove, HA3 8LE, Harrow, London, UK</span>
        </div>
        <div className="contact-row flex items-center gap-3 opacity-80">
          <Phone size={16} className="text-secondary" />
          <span>+44 75003 07127</span>
        </div>
        <div className="contact-row flex items-center gap-3 opacity-80">
          <Mail size={16} className="text-secondary" />
          <span>StreetFood@suratijogi.com</span>
        </div>
      </div>
      
      <div className="mt-8 flex gap-3">
        <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-xs font-bold hover:bg-secondary hover:text-ink cursor-pointer transition-all">f</div>
        <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-xs font-bold hover:bg-secondary hover:text-ink cursor-pointer transition-all">ig</div>
      </div>
    </section>
  );
};
