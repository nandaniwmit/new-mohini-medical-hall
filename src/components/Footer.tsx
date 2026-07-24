import React from 'react';
import { Phone, Mail, MapPin, HeartPulse, ExternalLink, Calendar, ShieldAlert } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  currentPage: string;
}

export default function Footer({ setCurrentPage, currentPage }: FooterProps) {
  const handleNav = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 transition-colors duration-300">
      
      {/* Upper Main Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div 
              onClick={() => handleNav('home')} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                <HeartPulse size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-base text-white leading-tight">
                  New Mohini
                </h4>
                <p className="text-[9px] font-mono font-medium text-emerald-400 uppercase tracking-widest leading-none">
                  Medical Hall
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your highly trusted local community medical store in Gaya, Bihar. Dedicated to dispensing certified, genuine medications, baby supplies, and advanced diagnostic healthcare tools.
            </p>
            <div className="space-y-2 pt-1 text-xs">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`} 
                className="flex items-center gap-2 hover:text-white transition-colors"
                id="footer-phone"
              >
                <Phone size={14} className="text-emerald-500" />
                <span>{BUSINESS_INFO.phoneFormatted}</span>
              </a>
              <a 
                href={`mailto:${BUSINESS_INFO.email}`} 
                className="flex items-center gap-2 hover:text-white transition-colors"
                id="footer-email"
              >
                <Mail size={14} className="text-emerald-500" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick navigation */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-2.5">
              Quick Shortcuts
            </h5>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'Business Profile' },
                { id: 'services', label: 'Medical Services' },
                { id: 'gallery', label: 'Store Tour Gallery' },
                { id: 'faq', label: 'FAQ & Patient Reviews' },
                { id: 'order', label: 'Upload Prescription & Order' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className={`hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-1 cursor-pointer ${
                      currentPage === link.id ? 'text-emerald-400 font-bold' : ''
                    }`}
                  >
                    <span>&bull;</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Key Departments */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-2.5">
              Departments
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Prescription Pharmacy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Diabetic & Insulin Care
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Baby Nursery Supplies
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Vitamins & Immune Supplements
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Medical Devices & Gear
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-emerald-400 transition-colors">
                  &bull; Clinical Surgical Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Physical location summary */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-emerald-500 pl-2.5">
              Our Location
            </h5>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex gap-2">
                <MapPin size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <p>
                  Tekari Rd, near Punjab National Bank, Gol Bagicha, Gaya, Bihar 823001
                </p>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl space-y-1.5 border border-slate-800">
                <p className="font-bold text-[10px] text-emerald-400 uppercase tracking-widest">
                  Store Dispatch Hours
                </p>
                <p className="text-[11px] text-slate-300">Mon - Sat: 8:30 AM - 10:00 PM</p>
                <p className="text-[11px] text-slate-300">Sunday: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Medical Disclaimer Panel */}
      <div className="bg-slate-950/65 border-t border-b border-slate-800/80 py-6 text-[10px] sm:text-xs text-slate-500 leading-relaxed px-4">
        <div className="max-w-7xl mx-auto flex gap-3">
          <ShieldAlert size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p>
            <strong>General Health & Pharmaceutical Disclaimer:</strong> All information, product listings, health articles, and dietary tips presented on this website are for educational purposes only and should not be used as a substitute for professional medical advice, clinical diagnosis, or therapeutic treatment. Always consult a registered medical practitioner before buying medications. Prescription items require verification before pickup.
          </p>
        </div>
      </div>

      {/* Bottom Legal Copyright block */}
      <div className="bg-slate-950 py-6 text-xs text-slate-500 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center sm:text-left">
            &copy; {currentYear} New Mohini Medical Hall. All Rights Reserved. Developed by{' '}
            <a 
              href="https://main.webmakerit.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-emerald-500 hover:text-emerald-400 font-medium underline transition-colors"
            >
              WMIT
            </a>
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-[11px]">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Dispensing</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer transition-colors">Medical Disclaimer</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
