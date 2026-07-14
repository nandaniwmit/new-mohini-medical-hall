import React, { useState } from 'react';
import { Phone, MapPin, Search, ArrowRight, ShieldCheck, Award, HeartPulse, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../data';

interface HeroProps {
  onSearchOpen: (initialQuery?: string) => void;
  setCurrentPage: (page: string) => void;
}

export default function Hero({ onSearchOpen, setCurrentPage }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchOpen(searchQuery);
    }
  };

  const handleGetDirections = () => {
    // Open Google Maps URL
    window.open("https://maps.google.com/?q=New+Mohini+Medical+Hall+Tekari+Rd+Gaya+Bihar", "_blank");
  };

  const trustBadges = [
    { icon: ShieldCheck, text: "100% Genuine Medicines" },
    { icon: Award, text: "Experienced Pharmacists" },
    { icon: Clock, text: "Fast Services & Packaging" },
    { icon: HeartPulse, text: "Trusted Local Pharmacy" }
  ];

  return (
    <section className="relative bg-transparent pt-10 pb-20 md:py-24 lg:py-32 overflow-hidden transition-colors duration-300">
      
      {/* Local Background Blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-300/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            
            {/* Tagline / Alert */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 w-fit text-xs font-semibold tracking-wide"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              Serving Gaya, Bihar Since 2005
            </motion.div>

            {/* Main Headlines */}
            <div className="space-y-4">
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-slate-900 dark:text-white leading-none tracking-tight"
                id="hero-title"
              >
                New Mohini <br />
                <span className="text-emerald-600 dark:text-emerald-400">Medical Hall</span>
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200"
              >
                Your Trusted Pharmacy in Tekari & Gaya
              </motion.p>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed"
              >
                Providing genuine medicines, prescription pharmaceutical care, daily health supplements, surgical essentials, baby care and personal care products directly from certified global distributors at affordable prices.
              </motion.p>
            </div>

            {/* Embedded Live Medicine Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="w-full max-w-lg"
            >
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <div className="absolute left-4 text-gray-400">
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Search and check medicine availability..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-28 py-3.5 bg-white/60 dark:bg-slate-900/60 text-slate-900 dark:text-white placeholder-slate-400 border border-white/55 dark:border-slate-800/60 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 backdrop-blur-md text-sm transition-all"
                  id="hero-search-input"
                />
                <button
                  type="submit"
                  className="absolute right-2 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-xl transition-all"
                  id="hero-search-btn"
                >
                  Search
                </button>
              </form>
              <div className="mt-2.5 flex items-center gap-2 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 px-1">
                <span>Popular:</span>
                {["Paracetamol", "Insulin", "Accu-Chek", "Multivitamins"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      onSearchOpen(term);
                    }}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 underline cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:shadow-xl"
                id="hero-btn-call"
              >
                <Phone size={16} />
                Call Store Now
              </a>

              <button
                onClick={() => setCurrentPage('order')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-emerald-800 bg-emerald-50 dark:text-emerald-300 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-slate-700 border border-emerald-200/50 dark:border-slate-700 active:scale-95 rounded-xl transition-all"
                id="hero-btn-whatsapp"
              >
                WhatsApp Order
                <ArrowRight size={16} />
              </button>

              <button
                onClick={handleGetDirections}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 active:scale-95 transition-colors"
                id="hero-btn-directions"
              >
                <MapPin size={16} className="text-red-500" />
                Get Directions
              </button>
            </motion.div>

          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/60 dark:border-slate-800/60 p-6 rounded-[2.5rem] shadow-2xl relative overflow-hidden group"
            >
              {/* Image with fallbacks */}
              <div className="h-64 sm:h-72 w-full rounded-2xl overflow-hidden mb-6 relative bg-emerald-50/20 dark:bg-slate-950/25 flex items-center justify-center border border-white/30 dark:border-slate-800/30">
                <img
                  src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80"
                  alt="New Mohini Medical Hall Store"
                  referrerPolicy="no-referrer"
                  className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                  <p className="text-white text-xs font-semibold">Genuine Pharmacy Store Front in Gaya, Bihar</p>
                </div>
              </div>

              {/* Quick Info Box */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Store Status</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400">
                    Active & Available
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <MapPin size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Tekari Rd, near Punjab National Bank, Gol Bagicha, Gaya, Bihar 823001</span>
                  </div>
                  <div className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <Phone size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Call Now: 07004917049</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Overlapping Decorative Healthcare Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="absolute -bottom-6 -right-2 hidden sm:flex items-center gap-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 dark:border-slate-850/50 max-w-[200px]"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-none">Safe Storage</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">24/7 cold-chain for vaccines & insulins</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Bottom Trust Badges Bar */}
        <div className="mt-20 border-t border-slate-200/50 dark:border-slate-800/80 pt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/40 hover:bg-white/80 dark:hover:bg-slate-900/80 transition-colors"
              >
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                  <badge.icon size={18} />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                  {badge.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
