import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, HelpCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../data';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;

    // Send formatted request to WhatsApp as a fallback action
    const textMessage = `Hello New Mohini Medical Hall,\n\nI have submitted a website contact form.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nMessage: ${message}`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encoded}`, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="py-12 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-100/50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
            Contact Us
          </span>
          <h2 className="text-3xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight" id="contact-title">
            We are Here to Support Your Health
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Reach out via phone, send us a digital inquiry, or visit our physical retail facility in Gaya. Our expert pharmacists are ready to consult.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Coordinates Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Cards */}
            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] border border-white/60 dark:border-slate-800/50 shadow-xl space-y-6">
              <h3 className="font-bold text-base text-slate-900 dark:text-white pb-3 border-b border-white/20 dark:border-slate-750">
                Store Location & Contacts
              </h3>

              <div className="space-y-5">
                {/* Location */}
                <div className="flex gap-4">
                  <div className="p-3 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-2xl flex-shrink-0 self-start">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Address</h4>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-semibold">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex gap-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-2xl flex-shrink-0 self-start">
                    <Phone size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Phone Numbers</h4>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="block text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500 font-bold transition-colors">
                      Primary: {BUSINESS_INFO.phoneFormatted}
                    </a>
                    <a href={`tel:07004917049`} className="block text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-500 font-semibold transition-colors">
                      Backup Support: +91 70049 17049
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/30 text-blue-500 rounded-2xl flex-shrink-0 self-start">
                    <Mail size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Email Address</h4>
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:text-blue-500 font-semibold transition-colors">
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] border border-white/60 dark:border-slate-800/50 shadow-xl space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white pb-3 border-b border-white/20 dark:border-slate-750">
                <Clock size={18} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-base">Working Hours</h3>
              </div>
              <div className="space-y-2.5">
                {BUSINESS_INFO.workingHours.map((wh, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-bold text-slate-500 dark:text-slate-400">{wh.days}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 px-3 py-1 rounded-lg">
                      {wh.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Contact/Inquiry Form */}
          <div className="lg:col-span-7 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-xl">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1.5">
              Send us a Message
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Do you have a question about bulk medicine rates, diagnostic systems, or special delivery? Submit this form and we'll open a direct chat.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center p-8 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl space-y-3">
                <CheckCircle size={48} className="text-emerald-500 animate-pulse" />
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Form Submitted Successfully!</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm">
                  We are launching WhatsApp with your inquiry detail so you can connect with our pharmacy directly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Singh"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. ramesh@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Your Message / Health Inquiry *
                  </label>
                  <textarea
                    required
                    placeholder="Specify names of medicines, required dosages, or home-care accessories you are searching for..."
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-xl shadow-lg shadow-emerald-600/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="contact-form-submit"
                >
                  <Send size={14} />
                  Submit Inquiry via WhatsApp
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Embedded Interactive Google Map Block */}
        <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-5 rounded-[2.5rem] border border-white/60 dark:border-slate-800/50 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 px-2">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Find Us on Google Maps
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Located near Punjab National Bank on Tekari Road, Gol Bagicha, Gaya.
              </p>
            </div>
            <button
              onClick={() => window.open("https://maps.google.com/?q=New+Mohini+Medical+Hall+Tekari+Rd+Gaya+Bihar", "_blank")}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              Open in Google Maps App &rarr;
            </button>
          </div>

          <div className="w-full h-80 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850">
            <iframe
              src={BUSINESS_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="New Mohini Medical Hall Location Map"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
