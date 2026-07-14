import React from 'react';
import { Shield, Users, Heart, Award, Sparkles, Compass, Eye, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, TIMELINE } from '../data';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "100% Genuine Care",
      desc: "Every pill, powder, and equipment we sell is sourced from verified corporate supply chains. We maintain zero-tolerance for counterfeit medication."
    },
    {
      icon: Heart,
      title: "Patient-First Empathy",
      desc: "We don't just sell boxes; we write down dosages in local Hindi, verify allergy overlap, and counsel customers with warmth and patience."
    },
    {
      icon: Users,
      title: "Community Trust",
      desc: "Serving Gaya, Bihar for over two decades has taught us that reputation is earned through transparent transactions and daily integrity."
    },
    {
      icon: Award,
      title: "Professional Standards",
      desc: "Our dispensing is governed by certified, registered pharmacists who keep their training and license regulations updated."
    }
  ];

  return (
    <div className="py-12 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Banner Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
            Our Story & Legacy
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            Caring for Gaya’s Health Since 2005
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Learn about our path, core values, and the vision that drives us to provide exceptional healthcare services to our community.
          </p>
        </div>

        {/* Business Story & Owner Message Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Narrative Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              The Journey of New Mohini Medical Hall
            </h3>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              <p>
                In 2005, <strong>New Mohini Medical Hall</strong> opened its doors as a modest retail counter in Gaya, Bihar. Founded with a solemn promise to never compromise on drug authenticity, the pharmacy quickly earned a reputation for reliability among local residents.
              </p>
              <p>
                As healthcare needs evolved, we recognized the struggles families faced in obtaining specialized, life-saving critical medicines. Over the years, we expanded our storage, partnered with direct national distributors, and introduced advanced cold-chain cooling to safeguard delicate serums, vaccines, and insulins.
              </p>
              <p>
                Today, under the leadership of Mr. Shashi Kumar, we have emerged as a premier healthcare landmark in Gol Bagicha. We combine old-world trust and personal hospitality with modern services like instant WhatsApp prescription ordering and rapid home deliveries.
              </p>
            </div>

             {/* Mission & Vision Mini Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/50 backdrop-blur-md">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
                  <Target size={18} />
                  <span className="font-bold text-sm">Our Mission</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  To provide the highest standard of genuine healthcare products, counseling, and swift pharmacy services at affordable prices to families in Gaya.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/50 backdrop-blur-md">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
                  <Eye size={18} />
                  <span className="font-bold text-sm">Our Vision</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  To remain the most trusted physical and digital healthcare partner in South Bihar, promoting medical transparency and community wellness.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Owner Message Card */}
          <div className="relative">
            {/* Background design accents */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-emerald-600/10 rounded-full animate-pulse" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600/5 rounded-full" />

            <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/60 dark:border-slate-800/50 shadow-xl relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 overflow-hidden shadow-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80"
                    alt={BUSINESS_INFO.owner.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white leading-tight">
                    {BUSINESS_INFO.owner.name}
                  </h4>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                    {BUSINESS_INFO.owner.designation}
                  </p>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed relative">
                <span className="absolute -top-3 -left-3 text-4xl text-emerald-200/50 font-serif leading-none">“</span>
                {BUSINESS_INFO.owner.message}
                <span className="absolute -bottom-5 right-2 text-4xl text-emerald-200/50 font-serif leading-none">”</span>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Our Core Pillars</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Four fundamental values guide how we treat every single patient, prescription, and transaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white/45 dark:bg-slate-900/45 backdrop-blur-md border border-white/50 dark:border-slate-800/50 shadow-sm hover:shadow-lg hover:bg-white/70 dark:hover:bg-slate-900/70 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="p-3 w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-4 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <v.icon size={20} />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">{v.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Timeline Legacy Section */}
        <div className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Timeline of Trust</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              The landmarks that shaped our pharmacy into the premier healthcare store of Gaya.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Center line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />

            <div className="space-y-12 relative">
              {TIMELINE.map((event, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`flex flex-col sm:flex-row items-stretch ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Timeline Node Content Card */}
                    <div className="w-full sm:w-1/2 pl-12 pr-4 sm:px-8">
                      <div className="p-6 rounded-3xl bg-white/45 dark:bg-slate-900/45 backdrop-blur-md border border-white/50 dark:border-slate-800/50 shadow-md relative group hover:border-emerald-500/40 hover:shadow-lg transition-all duration-300">
                        <span className="inline-block text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-md mb-2">
                          {event.year}
                        </span>
                        <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-1.5 group-hover:text-emerald-600 transition-colors">
                          {event.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Point Dot */}
                    <div className="absolute left-4 sm:left-1/2 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-4 border-emerald-600 dark:border-emerald-400 -translate-x-1/2 z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    </div>

                    {/* Spacing holder */}
                    <div className="hidden sm:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
