import React, { useState } from 'react';
import { 
  Search, ShieldCheck, Tag, Sparkles, BookOpen, Clock, 
  ArrowRight, HeartPulse, Send, Download, Phone, AlertCircle, RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDICINES_DATABASE, HEALTH_TIPS, BUSINESS_INFO } from '../data';
import { Medicine } from '../types';

interface HealthHubProps {
  onOrderPrefill: (medName: string) => void;
  searchFilterQuery?: string;
  onClearSearchQuery?: () => void;
}

export default function HealthHub({ 
  onOrderPrefill, 
  searchFilterQuery = '',
  onClearSearchQuery
}: HealthHubProps) {
  const [searchQuery, setSearchQuery] = useState(searchFilterQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTipId, setSelectedTipId] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Sync internal search state if parent updates the search query
  React.useEffect(() => {
    setSearchQuery(searchFilterQuery);
  }, [searchFilterQuery]);

  // Categories extracted dynamically from MEDICINES_DATABASE
  const categories = ['All', ...new Set(MEDICINES_DATABASE.map(med => med.category))];

  // Filter medicines based on search text and category selection
  const filteredMedicines = MEDICINES_DATABASE.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOrderRedirect = (med: Medicine) => {
    const prefillString = `${med.name} (${med.price})`;
    onOrderPrefill(prefillString);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSubscribed(false);
    }, 4000);
  };

  // Pre-designed Seasonal Offers
  const offers = [
    {
      title: "Chronic Care Loyalty",
      discount: "Flat 12% Off",
      description: "On monthly repeat orders of critical cardiac and diabetic medicines.",
      code: "CHRONIC12",
      badge: "Best Value"
    },
    {
      title: "First-Aid Bundle",
      discount: "10% Discount",
      description: "Assemble a customized emergency clinical home pack and get a discount.",
      code: "FIRSTAID10",
      badge: "Seasonal"
    },
    {
      title: "Senior Wellness Day",
      discount: "Free Diagnosis Check",
      description: "Visit our store on Wednesday mornings for free blood pressure monitoring.",
      code: "SENIORCARE",
      badge: "In-Store Offer"
    }
  ];

  return (
    <div className="space-y-24 py-12">
      
      {/* 1. INTERACTIVE MEDICINE SEARCH CATALOG */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/60 dark:border-slate-800/50 p-6 sm:p-8 rounded-[2rem] shadow-xl space-y-8">
        
        {/* Module Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-150 dark:border-slate-800 pb-5">
          <div>
            <span className="text-[10px] sm:text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
              Digital Catalog
            </span>
            <h3 className="text-xl sm:text-2xl font-sans font-bold text-slate-900 dark:text-white mt-2">
              Medicine Finder & Stock Check
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Search real-time stock lists and click "Order" to prefill our WhatsApp dispatch form.
            </p>
          </div>

          {/* Reset buttons if filtered by header */}
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                if (onClearSearchQuery) onClearSearchQuery();
              }}
              className="text-xs text-red-500 hover:underline flex items-center gap-1 font-bold"
            >
              <RefreshCw size={12} />
              Reset Search Filter
            </button>
          )}
        </div>

        {/* Search controls row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Text Input */}
          <div className="lg:col-span-4 relative">
            <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by name, ailment, or type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-150 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Category Filter Chips scrollable on mobile */}
          <div className="lg:col-span-8 flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 text-[11px] font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Medicines Result Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMedicines.map((med) => (
              <motion.div
                layout
                key={med.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white/20 dark:bg-slate-900/25 rounded-2xl p-4 border border-white/30 dark:border-slate-800/30 flex flex-col justify-between group hover:border-emerald-500/30 hover:bg-white/60 dark:hover:bg-slate-900/45 transition-all duration-300"
              >
                <div className="space-y-3">
                  {/* Thumbnail and type */}
                  <div className="h-32 w-full rounded-xl overflow-hidden relative bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                    <img
                      src={med.image}
                      alt={med.name}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 text-[10px] font-bold text-white bg-slate-900/85 px-2 py-0.5 rounded-md">
                      {med.type}
                    </span>
                    {med.inStock ? (
                      <span className="absolute top-2 right-2 text-[9px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                        In Stock
                      </span>
                    ) : (
                      <span className="absolute top-2 right-2 text-[9px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                      {med.category}
                    </span>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-white mt-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {med.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mt-1">
                      {med.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-150 dark:border-slate-800/80 mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium">Price rate</p>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white">{med.price}</p>
                  </div>
                  <button
                    onClick={() => handleOrderRedirect(med)}
                    className="text-[10px] font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    Order Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredMedicines.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-2">
              <AlertCircle size={32} />
              <p className="font-bold text-sm">No specific matching medicines found</p>
              <p className="text-xs max-w-sm leading-relaxed">
                But don't worry! We stock thousands of items. Submit a custom request via our WhatsApp form and we will arrange it immediately.
              </p>
            </div>
          )}
        </div>

      </section>

      {/* 2. PROMOTIONAL OFFERS & DISCOUNTS */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
            Promotions & Health Schemes
          </span>
          <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white">
            Available Offers & Direct Discounts
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            We operate with low margins to make standard healthcare accessible for every family in Gaya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-3xl border border-white/60 dark:border-slate-850/50 shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-bl-full pointer-events-none" />
              
              <div className="space-y-3">
                <span className="inline-block text-[9px] font-extrabold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {offer.badge}
                </span>
                <h4 className="font-bold text-sm text-slate-850 dark:text-white">
                  {offer.title}
                </h4>
                <div className="text-lg sm:text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {offer.discount}
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  {offer.description}
                </p>
              </div>

              {/* Promo Coupon copy bar */}
              <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-150 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-400">Promo:</span>
                <span className="font-mono text-slate-800 dark:text-slate-200 font-extrabold uppercase">
                  {offer.code}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LATEST HEALTH TIPS / KNOWLEDGE BASE BLOG */}
      <section className="space-y-8" id="health-tips-section">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-slate-150 dark:border-slate-800 pb-5">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
              Knowledge Hub
            </span>
            <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white mt-2">
              Latest Health Awareness & Tips
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Read verified guidance on medicine storage, self-care safety, and vital home-diagnostics compiled by our medical team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HEALTH_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-white/60 dark:border-slate-850/50 shadow-lg overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="h-44 w-full relative overflow-hidden bg-slate-100">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    referrerPolicy="no-referrer"
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold text-white bg-emerald-600 px-2 py-0.5 rounded">
                    {tip.category}
                  </span>
                </div>
                
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {tip.readTime}
                    </span>
                    <span>&bull;</span>
                    <span>{tip.date}</span>
                  </div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug line-clamp-2">
                    {tip.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {selectedTipId === tip.id ? tip.content : tip.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setSelectedTipId(selectedTipId === tip.id ? null : tip.id)}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 hover:underline cursor-pointer"
                >
                  {selectedTipId === tip.id ? 'Show Less' : 'Read Full Article'}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DOWNLOAD PRESCRIPTION REMINDER & EXTRA UTILITIES */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-850 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full pointer-events-none" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-900 px-2.5 py-1 rounded-md">
              <Download size={12} />
              Checklist Reminder
            </span>
            <h3 className="text-lg sm:text-xl font-bold leading-tight">
              Preparing Your Digital Prescription Prior to Checkouts?
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              Always request your consulting doctor to write the complete salt composition or brand names clearly. Ensure that the patient's age, prescription date, doctor signature, and license number are visible in your file before uploading. This speeds up drug license inspections!
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2 text-xs">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-emerald-400" />
                Valid Licensing Compliant
              </span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <Clock size={16} className="text-emerald-400" />
                24-Hour Procurement
              </span>
            </div>
          </div>

          <div className="md:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest">
              Emergency Services
            </h4>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500">Need immediate counseling?</p>
              <a href={`tel:${BUSINESS_INFO.phone}`} className="text-lg font-extrabold text-white hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                <Phone size={16} className="text-emerald-500 animate-bounce" />
                {BUSINESS_INFO.phoneFormatted}
              </a>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              We stock life-saving cardiac kits, asthma bronchodilator inhalers, and standard home oxygen monitor units ready for dispatch.
            </p>
          </div>

        </div>
      </section>

      {/* 5. NEWSLETTER SUBSCRIPTION MODULE */}
      <section className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/50 dark:border-slate-800/45 p-8 sm:p-12 rounded-[2rem] shadow-xl">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <HeartPulse size={36} className="text-emerald-600 dark:text-emerald-400 mx-auto animate-pulse" />
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Subscribe to Health Alerts & Discounts
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Get notified immediately on community vaccination camps, diabetic support drives, and exclusive winter medical discounts in Gaya.
            </p>
          </div>

          {newsletterSubscribed ? (
            <div className="bg-white dark:bg-slate-850 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-2 font-bold text-sm">
              <ShieldCheck size={18} />
              Thank you! You have been successfully subscribed.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center gap-2.5 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full text-xs p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md cursor-pointer whitespace-nowrap active:scale-95 transition-all"
              >
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
