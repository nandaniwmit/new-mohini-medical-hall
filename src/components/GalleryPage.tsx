import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY } from '../data';

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Store Front' | 'Shelves' | 'Products' | 'Medical Equipment' | 'Customers'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterCategories = ['All', 'Store Front', 'Shelves', 'Products', 'Medical Equipment', 'Customers'] as const;

  const filteredImages = activeFilter === 'All' 
    ? GALLERY 
    : GALLERY.filter(img => img.category === activeFilter);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === 0 ? filteredImages.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === filteredImages.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <div className="py-12 bg-transparent transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
            Visual Tour
          </span>
          <h2 className="text-3xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight" id="gallery-title">
            Our Store & Facility Gallery
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A glimpse into New Mohini Medical Hall in Gaya. Browse our sterile medicine cupboards, diagnostics catalog, and welcoming retail space.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center items-center gap-2 border-b border-white/20 dark:border-slate-800/20 pb-6">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveFilter(cat);
                setLightboxIndex(null); // Reset lightbox references
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer backdrop-blur-sm ${
                activeFilter === cat
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/15'
                  : 'bg-white/40 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/70 border border-white/50 dark:border-slate-850/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, idx) => {
              // We find the original index of the item in the filtered view
              return (
                <motion.div
                  layout
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-3xl overflow-hidden shadow-lg border border-white/60 dark:border-slate-800/50 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md cursor-pointer"
                  onClick={() => setLightboxIndex(idx)}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative">
                    <img
                      src={image.url}
                      alt={image.caption}
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                      <div className="self-end p-1.5 bg-white/20 backdrop-blur-md rounded-lg">
                        <ZoomIn size={16} />
                      </div>
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {image.category}
                        </span>
                        <p className="text-xs font-medium line-clamp-2">
                          {image.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Lightbox Overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
                title="Close"
              >
                <X size={20} />
              </button>

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 p-3 bg-white/5 hover:bg-white/15 text-white rounded-full transition-colors cursor-pointer"
                title="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Lightbox Main Container */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="max-w-4xl w-full max-h-[80vh] flex flex-col items-center justify-center gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full h-[65vh] rounded-2xl overflow-hidden bg-zinc-900/50 flex items-center justify-center relative">
                  <img
                    src={filteredImages[lightboxIndex].url}
                    alt={filteredImages[lightboxIndex].caption}
                    referrerPolicy="no-referrer"
                    className="object-contain max-h-full max-w-full"
                  />
                </div>
                
                {/* Lightbox Info */}
                <div className="text-center text-white max-w-xl px-4 space-y-1">
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/80 px-2.5 py-1 rounded">
                    {filteredImages[lightboxIndex].category}
                  </span>
                  <p className="text-sm sm:text-base font-semibold mt-1">
                    {filteredImages[lightboxIndex].caption}
                  </p>
                  <p className="text-xs text-zinc-400">
                    Image {lightboxIndex + 1} of {filteredImages.length}
                  </p>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 p-3 bg-white/5 hover:bg-white/15 text-white rounded-full transition-colors cursor-pointer"
                title="Next Image"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
