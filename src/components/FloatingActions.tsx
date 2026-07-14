import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, Send, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '../data';

interface FloatingActionsProps {
  setCurrentPage: (page: string) => void;
}

export default function FloatingActions({ setCurrentPage }: FloatingActionsProps) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppDirect = () => {
    const textMessage = `Hello New Mohini Medical Hall,\n\nI am visiting your website and have an inquiry about medicines.`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      
      {/* 1. Back to Top Button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            className="p-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-full shadow-lg transition-colors cursor-pointer"
            title="Back to Top"
            id="floating-back-to-top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. Floating Click to Call Button */}
      <a
        href={`tel:${BUSINESS_INFO.phone}`}
        className="p-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
        title="Direct Phone Call Support"
        id="floating-call-btn"
      >
        <Phone size={20} className="animate-pulse" />
      </a>

      {/* 3. Floating WhatsApp Support Button */}
      <button
        onClick={handleWhatsAppDirect}
        className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
        title="Direct WhatsApp Messenger"
        id="floating-whatsapp-btn"
      >
        <MessageSquare size={20} />
      </button>

    </div>
  );
}
