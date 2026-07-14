import React, { useState } from 'react';
import { 
  ClipboardCheck, Pill, Dumbbell, Baby, Sparkles, 
  Activity, ShieldAlert, HeartPulse, Send, CheckCircle, Info 
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, BUSINESS_INFO } from '../data';

interface ServicesPageProps {
  onServiceInquire: (serviceTitle: string) => void;
}

export default function ServicesPage({ onServiceInquire }: ServicesPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(SERVICES[0].id);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryText, setInquiryText] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ClipboardCheck': return ClipboardCheck;
      case 'Pill': return Pill;
      case 'Dumbbell': return Dumbbell;
      case 'Baby': return Baby;
      case 'Sparkles': return Sparkles;
      case 'Activity': return Activity;
      case 'ShieldAlert': return ShieldAlert;
      case 'HeartPulse': return HeartPulse;
      default: return Info;
    }
  };

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;

    // Send via WhatsApp
    const message = `Hello New Mohini Medical Hall,\n\nI have a general service inquiry.\n\nName: ${inquiryName}\nPhone: ${inquiryPhone}\nSelected Service: ${selectedService.title}\nMessage: ${inquiryText || 'None'}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodedMessage}`, '_blank');

    setInquirySubmitted(true);
    setTimeout(() => {
      setInquiryName('');
      setInquiryPhone('');
      setInquiryText('');
      setInquirySubmitted(false);
    }, 4000);
  };

  return (
    <div className="py-12 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-100/50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
            Our Healthcare Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight" id="services-title">
            Complete Pharmaceutical & Home Care Support
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            From critical life-saving medications under deep refrigeration to modern diagnostic devices and nursery care, we have Gaya covered.
          </p>
        </div>

        {/* Services Master Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Quick list triggers */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider px-2 mb-4">
              Select Healthcare Department
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {SERVICES.map((srv) => {
                const IconComponent = getIcon(srv.icon);
                const isSelected = srv.id === selectedServiceId;
                return (
                  <button
                    key={srv.id}
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`flex items-center gap-3 w-full p-4 rounded-xl text-left border transition-all duration-300 ${
                      isSelected 
                        ? 'bg-white/80 dark:bg-slate-800/80 border-emerald-500/60 dark:border-emerald-500/50 shadow-md text-emerald-700 dark:text-emerald-400' 
                        : 'bg-white/35 dark:bg-slate-900/35 backdrop-blur-md border-white/30 dark:border-slate-800/40 hover:bg-white/65 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300'
                    }`}
                    id={`service-trigger-${srv.id}`}
                  >
                    <div className={`p-2 rounded-lg ${
                      isSelected 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}>
                      <IconComponent size={18} />
                    </div>
                    <span className="text-xs sm:text-sm font-bold tracking-tight">
                      {srv.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Deep-dive Service Showcase */}
          <div className="lg:col-span-8">
            <motion.div
              key={selectedServiceId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] border border-white/60 dark:border-slate-800/50 shadow-xl flex flex-col justify-between h-full"
            >
              <div className="space-y-6">
                {/* Showcase Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-700 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                      {React.createElement(getIcon(selectedService.icon), { size: 24 })}
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {selectedService.title}
                      </h4>
                      <p className="text-[10px] sm:text-xs font-mono text-slate-400 dark:text-slate-500 uppercase mt-0.5 tracking-wider">
                        New Mohini Department
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onServiceInquire(selectedService.title)}
                    className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    Order this department
                  </button>
                </div>

                {/* Narrative Details */}
                <div className="space-y-4">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    {selectedService.description}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* Key Features Bullet List */}
                <div className="space-y-3 pt-3">
                  <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                    What we provide:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Extra banner warning for Prescription drugs */}
              {selectedService.id === 'srv-1' && (
                <div className="mt-8 p-3.5 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 rounded-xl flex items-start gap-3">
                  <Info size={16} className="text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[10px] sm:text-xs text-amber-800 dark:text-amber-300 leading-normal">
                    <strong>Important Regulatory Note:</strong> Schedule H and H1 medications require a photo upload of a prescription from a registered Indian doctor before fulfillment.
                  </p>
                </div>
              )}
            </motion.div>
          </div>

        </div>

        {/* Quick Inquiry Form */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 dark:from-emerald-800 dark:to-teal-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Can't find a specific medicine or medical tool?
              </h4>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                Send us a quick inquiry directly. We have dynamic partnerships with distributors and can procure customized medical kits, braces, or rare drugs within 24 hours.
              </p>
              <div className="pt-2">
                <p className="text-xs text-emerald-200">Or Call Direct support:</p>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-lg sm:text-xl font-bold hover:underline">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl text-slate-900 dark:text-white p-6 sm:p-8 rounded-[2rem] shadow-xl border border-white/60 dark:border-slate-800/50">
              <h5 className="font-bold text-sm sm:text-base text-slate-800 dark:text-white mb-4">
                Send Quick Service Inquiry
              </h5>
              
              {inquirySubmitted ? (
                <div className="flex flex-col items-center justify-center py-6 text-center text-emerald-600 dark:text-emerald-400 space-y-2">
                  <CheckCircle size={40} className="animate-bounce" />
                  <p className="font-bold text-sm">Opening WhatsApp Chat...</p>
                  <p className="text-xs text-slate-500">Your inquiry format has been pre-filled.</p>
                </div>
              ) : (
                <form onSubmit={handleQuickInquiry} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Sharma"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full text-xs p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full text-xs p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      Selected Department / Inquiry Details
                    </label>
                    <textarea
                      placeholder={`Tell us what you're looking for regarding ${selectedService.title}...`}
                      rows={3}
                      value={inquiryText}
                      onChange={(e) => setInquiryText(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    <Send size={14} />
                    Inquire via WhatsApp
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
