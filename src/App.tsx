import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Award, DollarSign, Clock, ClipboardCheck, 
  HeartPulse, ThumbsUp, MessageSquare, ArrowRight, Activity, 
  Layers, Star, HelpCircle, ChevronDown, ChevronUp, MapPin, 
  Phone, Sparkles, Gift, CheckCircle, Search, ShoppingBag, Eye 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Core Data & Info
import { BUSINESS_INFO, MEDICINES_DATABASE, CATEGORIES, SERVICES, TESTIMONIALS, FAQS, HEALTH_TIPS } from './data';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import GalleryPage from './components/GalleryPage';
import ContactPage from './components/ContactPage';
import WhatsAppOrderForm from './components/WhatsAppOrderForm';
import HealthHub from './components/HealthHub';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [prefilledMedicine, setPrefilledMedicine] = useState('');
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  // Sync hash routing on reload or hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['home', 'about', 'services', 'gallery', 'faq', 'contact', 'order'];
      if (hash && validPages.includes(hash)) {
        setCurrentPage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Execute on initial load
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync Dark Mode state with DOM document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Global WMIT Tracker Hook Integration
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
        localStorage.setItem('wmit_active_cid', urlParams.get('cid'));
    }
    
    if (!cid) return;

    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
        if (currentPage) {
            return currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
        }
        const path = window.location.pathname;
        const segment = path.replace(/\/$/, "").split("/").pop();
        return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
        const payload = {
            cid: cid, visitor_id: visitorId, session_id: sessionId,
            page_name: getPageName(), referrer: document.referrer || '',
            device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
            browser: navigator.userAgent, action: 'init'
        };
        fetch(TRACKING_ENDPOINT, { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(err => {});
    };

    const sendExitPayload = () => {
        const payload = { cid: cid, session_id: sessionId, page_name: getPageName(), action: 'page_change' };
        if (navigator.sendBeacon) {
            const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
            navigator.sendBeacon(TRACKING_ENDPOINT, blob);
        } else {
            fetch(TRACKING_ENDPOINT, { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(err => {});
        }
    };

    sendInitPayload();

    const handleLocationChange = () => {
        sendExitPayload();
        setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', sendExitPayload);
    
    const handleVisibilityChange = () => {
        if (document.visibilityState === 'hidden') { sendExitPayload(); }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
        sendExitPayload();
        window.removeEventListener('popstate', handleLocationChange);
        window.removeEventListener('pagehide', sendExitPayload);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [currentPage]);

  // Dynamic SEO Page Title & Metadata Update + JSON-LD Schema Injection
  useEffect(() => {
    // 1. Title translation
    const titleMap: Record<string, string> = {
      home: "New Mohini Medical Hall | Genuine Medicines & Pharmacy in Gaya",
      about: "About Our Story & Legacy | New Mohini Medical Hall",
      services: "Healthcare Services & Surgical Supplies | New Mohini Medical Hall",
      gallery: "Store Tour Facility Gallery | New Mohini Medical Hall",
      faq: "Frequently Asked Questions & Customer Reviews | New Mohini Medical Hall",
      contact: "Find Us, Call & Hours | New Mohini Medical Hall",
      order: "Order Medicines via WhatsApp & Upload Prescription | New Mohini Medical Hall"
    };
    document.title = titleMap[currentPage] || "New Mohini Medical Hall | Trusted Pharmacy in Gaya";

    // 2. Schema Injection for SEO
    // Remove previous schema scripts to avoid duplication
    const oldScript = document.getElementById('seo-schema-script');
    if (oldScript) oldScript.remove();

    // Setup Local Pharmacy Schema
    const pharmacySchema = {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": BUSINESS_INFO.name,
      "image": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Tekari Rd, near Punjab National Bank, Gol Bagicha",
        "addressLocality": "Gaya",
        "addressRegion": "Bihar",
        "postalCode": "823001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "24.796",
        "longitude": "84.996"
      },
      "url": window.location.origin,
      "telephone": BUSINESS_INFO.phone,
      "priceRange": "₹₹",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "08:30",
          "closes": "22:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "09:00",
          "closes": "20:00"
        }
      ]
    };

    // Setup FAQ List Schema
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQS.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };

    // Setup Breadcrumbs Schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": currentPage.toUpperCase(),
          "item": `${window.location.origin}/#${currentPage}`
        }
      ]
    };

    const combinedSchema = [pharmacySchema, faqSchema, breadcrumbSchema];

    const script = document.createElement('script');
    script.id = 'seo-schema-script';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(combinedSchema);
    document.head.appendChild(script);

  }, [currentPage]);

  const handleSearchOpen = (initialQuery = '') => {
    setSearchQuery(initialQuery);
    setSearchOpen(true);
    setCurrentPage('home'); // Bring them back to home search catalog
    
    // Smooth scroll down to HealthHub/Catalog section
    setTimeout(() => {
      const catalogSection = document.getElementById('catalog-search-section');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const handleOrderPrefill = (medName: string) => {
    setPrefilledMedicine(medName);
    setCurrentPage('order');
    window.location.hash = 'order';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (catName: string) => {
    setCurrentPage('home');
    setSearchQuery(catName);
    setTimeout(() => {
      const catalogSection = document.getElementById('catalog-search-section');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // ----------------- SUBPAGE RENDERERS -----------------
  
  const renderHomePage = () => {
    return (
      <div className="space-y-24 pb-20">
        
        {/* SECTION 2: Hero (Header is persistent outside, so this is Hero) */}
        <Hero onSearchOpen={handleSearchOpen} setCurrentPage={setCurrentPage} />

        {/* SECTION 3: Why Choose Us (Attractive cards grid) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
              Our Competence
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
              Why Choose New Mohini Medical Hall
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              For over two decades, we have remained the leading, highly recommended chemist & pharmacy retail shop in Gaya by delivering on absolute promises.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "100% Genuine Medicines", desc: "Procured exclusively from direct, company-certified pharmaceutical distributors." },
              { icon: Award, title: "Experienced Staff", desc: "Licensed pharmacists ready to verify prescriptions and advise on accurate usage rules." },
              { icon: DollarSign, title: "Affordable Prices", desc: "We provide honest, patient-friendly discounts on vital, chronic life-saving formulas." },
              { icon: Clock, title: "Fast Services", desc: "No long queues. We pack, label, and dispatch your required drugs within minutes." },
              { icon: ClipboardCheck, title: "Prescription Focus", desc: "A robust stockpile of complex cardio, diabetes, and psychiatric therapeutic compounds." },
              { icon: HeartPulse, title: "Healthcare Products", desc: "One-stop shop for baby formula, sanitizers, derm creams, and daily healthcare gear." },
              { icon: ThumbsUp, title: "Trusted Local Pharmacy", desc: "A flawless rating for integrity and family support since our initial setup in 2005." },
              { icon: MessageSquare, title: "Easy WhatsApp Support", desc: "Skip calling. Send a photo of your prescription and get medicines verified and delivered." }
            ].map((card, i) => (
              <div 
                key={i} 
                className="bg-white/45 dark:bg-slate-900/45 backdrop-blur-md p-6 rounded-3xl border border-white/60 dark:border-slate-800/45 shadow-sm hover:shadow-lg hover:bg-white/75 dark:hover:bg-slate-900/75 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="p-3 w-12 h-12 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl mb-4 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <card.icon size={22} />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">{card.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: Our Services (Preview highlights) */}
        <section className="bg-white/10 dark:bg-slate-950/10 py-16 border-y border-white/30 dark:border-slate-900/30 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-100/60 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
                  Departments
                </span>
                <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-900 dark:text-white mt-3">
                  Our Pharmacy Departments
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Explore specialized medical aisles managed by our clinical pharmacists.
                </p>
              </div>
              <button 
                onClick={() => {
                  setCurrentPage('services');
                  window.location.hash = 'services';
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Explore All Departments &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.slice(0, 4).map((srv, idx) => (
                <div 
                  key={idx}
                  className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-3">
                    <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase font-mono tracking-widest">
                      SERVICE 0{idx + 1}
                    </span>
                    <h4 className="font-bold text-sm text-slate-850 dark:text-white">
                      {srv.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setCurrentPage('services');
                      window.location.hash = 'services';
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline mt-4 flex items-center gap-1.5"
                  >
                    Detail Specs
                    <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Featured Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
              Aisle Sections
            </span>
            <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white">
              Featured Healthcare Categories
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click a category card below to filter and search items directly in our live inventory.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-5 rounded-3xl border border-white/50 dark:border-slate-800/50 hover:border-emerald-500/40 hover:bg-white/80 dark:hover:bg-slate-900/85 hover:shadow-lg shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3.5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Layers size={18} />
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-850 dark:text-white leading-tight">
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-snug line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  <span>{cat.count}+ Stock SKUs</span>
                  <span>View &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: Why Customers Trust Us */}
        <section className="bg-gradient-to-r from-slate-950/80 to-slate-900/80 text-slate-400 py-20 backdrop-blur-md border-y border-slate-800/40 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/80 border border-emerald-900 px-3 py-1 rounded">
                  Why We Are Trusted
                </span>
                <h3 className="text-3xl font-sans font-extrabold text-white leading-tight tracking-tight">
                  Over 20+ Years of Pure Healthcare Service
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-lg">
                  Integrity is the core dosage of New Mohini Medical Hall. We are recognized as the cornerstone of health in Gaya by providing prompt, patient-friendly guidance and verified formulas.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "Experienced Chemist", desc: "20+ years of local history" },
                  { title: "Cold-chain control", desc: "Safe Insulin refrigeration" },
                  { title: "Polite staff", desc: "Hindi dosage tags written" },
                  { title: "Affordable price", desc: "Fixed patient discounts" }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-900/40 border border-slate-800/45 rounded-xl space-y-1.5 backdrop-blur-md">
                    <span className="text-emerald-400 font-extrabold text-sm sm:text-base">✓</span>
                    <h5 className="font-bold text-xs text-white">{item.title}</h5>
                    <p className="text-[10px] text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 7: Working Process */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
              Fulfillment
            </span>
            <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white">
              Our 4-Step Ordering Process
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Skip standard billing queues and delays. We make acquiring essential medicines transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              { num: "01", title: "Submit Order Detail", desc: "Browse products on this portal and specify medicine requirements or write custom lists in our form." },
              { num: "02", title: "Verify Prescription", desc: "Upload a photo of your prescription. Our pharmacists inspect for accurate dosage and chemical safety." },
              { num: "03", title: "Bill & Price Confirmation", desc: "We immediately send you a summary of the finalized bill and dispatch timing details on WhatsApp." },
              { num: "04", title: "Swift Dispatch / Pickup", desc: "Collect packed medication from our Tekari Road counter or get it dispatched to your door in Gaya." }
            ].map((step, index) => (
              <div 
                key={index} 
                className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-3xl border border-white/50 dark:border-slate-800/50 relative flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <span className="text-2xl font-extrabold font-mono text-emerald-600/30 dark:text-emerald-400/20">
                    {step.num}
                  </span>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-850 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Catalog Search Anchor */}
        <div id="catalog-search-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HealthHub 
              onOrderPrefill={handleOrderPrefill} 
              searchFilterQuery={searchQuery}
              onClearSearchQuery={() => setSearchQuery('')}
            />
          </div>
        </div>

        {/* SECTION 8: Customer Testimonials (min 6 cards slider/grid) */}
        <section className="bg-white/10 dark:bg-slate-950/10 py-16 border-y border-white/20 dark:border-slate-900/25 transition-colors" id="testimonials-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-100/60 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
                Testimonials
              </span>
              <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-900 dark:text-white mt-3">
                Loved by Families in Gaya
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Browse real reviews from doctors, local regular patients, and senior citizens we serve daily.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((review) => (
                <div 
                  key={review.id}
                  className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-6 rounded-[2rem] border border-white/60 dark:border-slate-800/60 shadow-lg flex flex-col justify-between space-y-6 hover:shadow-xl transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 flex-shrink-0">
                      <img 
                        src={review.avatar} 
                        alt={review.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h5 className="font-bold text-xs text-slate-900 dark:text-white leading-none">
                        {review.name}
                      </h5>
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: FAQ Section */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="faq-section">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-md">
              Knowledge Base
            </span>
            <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear information on medicine authenticity, schedule-H drugs, delivery logistics, and returning policies.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq) => {
              const isOpen = activeFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-white/55 dark:bg-slate-900/55 backdrop-blur-md rounded-2xl border border-white/50 dark:border-slate-800/50 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <button
                    onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                    id={`faq-trigger-${faq.id}`}
                  >
                    <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white leading-snug">
                      {faq.question}
                    </span>
                    <span className="text-slate-400 flex-shrink-0">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-750"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 10: Google Map & Contact CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 dark:from-emerald-800 dark:to-teal-900 rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
            <div className="space-y-3 max-w-lg text-center md:text-left">
              <span className="inline-block text-[10px] font-extrabold bg-white/10 px-2.5 py-1 rounded">
                Fast Processing
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Urgent Medicines Needed? Dispatch Now!
              </h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Connect with our duty pharmacist on Tekari Road. Send us details over WhatsApp or call directly for immediate pick-up.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-5 py-3 text-xs font-bold text-emerald-800 bg-white hover:bg-slate-100 rounded-xl transition-all shadow-md"
                id="cta-bottom-call"
              >
                Call: {BUSINESS_INFO.phoneFormatted}
              </a>
              <button
                onClick={() => {
                  setCurrentPage('order');
                  window.location.hash = 'order';
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-950 border border-slate-800/40 rounded-xl transition-all shadow-md cursor-pointer"
                id="cta-bottom-whatsapp"
              >
                WhatsApp Order Form
              </button>
            </div>
          </div>
        </section>

      </div>
    );
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return renderHomePage();
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage onServiceInquire={handleOrderPrefill} />;
      case 'gallery':
        return <GalleryPage />;
      case 'faq':
        return (
          <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
            {/* Direct testimonial layout with title */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950 px-3 py-1.5 rounded-full">
                Patient Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                What Doctors & Patients Say
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((review) => (
                <div key={review.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic">"{review.comment}"</p>
                  <p className="text-[11px] font-bold text-slate-850 dark:text-white mt-2">- {review.name} ({review.role})</p>
                </div>
              ))}
            </div>

            <div className="space-y-6 pt-10 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center">Frequently Answered Queries</h3>
              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <div key={faq.id} className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700">
                    <h4 className="font-bold text-xs sm:text-sm text-slate-850 dark:text-white mb-2">{faq.question}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'contact':
        return <ContactPage />;
      case 'order':
        return (
          <WhatsAppOrderForm 
            prefilledMedicine={prefilledMedicine} 
            onClearPrefill={() => setPrefilledMedicine('')}
          />
        );
      default:
        return renderHomePage();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Background Mesh Gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-200 dark:bg-blue-950/20 blur-[130px] opacity-45 pointer-events-none z-0"></div>
      <div className="fixed bottom-[10%] right-[-5%] w-[45%] h-[45%] rounded-full bg-emerald-200 dark:bg-emerald-950/20 blur-[130px] opacity-45 pointer-events-none z-0"></div>
      <div className="fixed top-[40%] right-[10%] w-[35%] h-[35%] rounded-full bg-teal-200/50 dark:bg-teal-950/15 blur-[120px] opacity-30 pointer-events-none z-0"></div>

      {/* Dynamic Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onSearchOpen={() => handleSearchOpen()}
      />

      {/* Main Container rendering sub-pages with layout animations */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Floating Controls (Call, WhatsApp, Top Scroll) */}
      <FloatingActions setCurrentPage={setCurrentPage} />

      {/* Footer component */}
      <Footer setCurrentPage={setCurrentPage} currentPage={currentPage} />

    </div>
  );
}
