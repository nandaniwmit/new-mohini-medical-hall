import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Moon, Sun, Search, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onSearchOpen: () => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  darkMode,
  setDarkMode,
  onSearchOpen
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'faq', label: 'FAQ & Reviews' },
    { id: 'contact', label: 'Contact' },
    { id: 'order', label: 'Order Medicines' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    window.location.hash = id;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top bar with quick emergency call and store status */}
      <div className="bg-emerald-700 dark:bg-emerald-900 text-white text-xs py-2 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open Now: 8:30 AM - 10:00 PM
            </span>
            <span className="hidden md:inline text-emerald-100">|</span>
            <span className="hidden md:inline text-emerald-100">📍 Tekari Rd, Near PNB, Gaya</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="flex items-center gap-1 hover:text-emerald-200 transition-colors font-semibold"
              id="header-top-call"
            >
              <Phone size={12} className="text-emerald-300 animate-bounce" />
              Emergency Call: {BUSINESS_INFO.phoneFormatted}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white/40 dark:border-slate-800/40 shadow-lg shadow-slate-100/10 dark:shadow-slate-950/25 py-3' 
          : 'bg-white/45 dark:bg-slate-900/45 backdrop-blur-md py-4 border-b border-white/20 dark:border-slate-800/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
            id="header-logo-brand"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <HeartPulse size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg sm:text-xl text-gray-900 dark:text-white leading-tight tracking-tight group-hover:text-emerald-600 transition-colors">
                New Mohini
              </h1>
              <p className="text-[10px] sm:text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-widest leading-none">
                Medical Hall
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all relative ${
                  currentPage === item.id
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={onSearchOpen}
              className="p-2 text-gray-500 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              title="Search Medicines"
              id="header-search-btn"
            >
              <Search size={20} />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-500 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              title="Toggle Theme"
              id="header-theme-toggle"
            >
              {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>

            {/* CTA Buttons */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200/50 dark:border-emerald-800/50 rounded-lg transition-all"
              id="header-cta-call"
            >
              Call Store
            </a>

            <button
              onClick={() => handleNavClick('order')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm shadow-emerald-600/10 transition-all hover:shadow-md"
              id="header-cta-whatsapp"
            >
              WhatsApp Order
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              aria-label="Toggle menu"
              id="header-mobile-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 fixed top-[105px] sm:top-[93px] left-0 w-full z-40 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all flex items-center justify-between ${
                    currentPage === item.id
                      ? 'bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400'
                      : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-800/50'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
                  )}
                </button>
              ))}

              <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-col gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="w-full inline-flex items-center justify-center py-3 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/50 rounded-xl"
                  id="mobile-call-cta"
                >
                  Call Now: {BUSINESS_INFO.phoneFormatted}
                </a>
                <button
                  onClick={() => handleNavClick('order')}
                  className="w-full inline-flex items-center justify-center py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md"
                  id="mobile-whatsapp-cta"
                >
                  WhatsApp Order Form
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
