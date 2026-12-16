'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiXMark, HiArrowRight } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { industryMeta, productSections } from '@/data/products';

const WHATSAPP_NUMBER = '919426877168';

export default function ProductModal({ product, onClose }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!product) return null;

  const categoryColor = product.categoryColor || '#1e3a5f';
  const accent = product.accent || categoryColor;
  const section = productSections.find(s => s.id === product.category);
  const relatedProducts = section?.products.filter(p => p.id !== product.id).slice(0, 4) || [];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi, I'm interested in:\n\n*${product.name}*\nCategory: ${product.sectionLabel || section?.label || ''}\nGrade: ${product.grade || 'Standard'}\n\nPlease share best price, sizes available, and delivery timeline.`
  )}`;

  const strengths = [];
  if (product.grade) strengths.push(`Premium ${product.grade} grade material`);
  if (product.specs?.[2]) strengths.push(product.specs[2]);
  strengths.push('All sizes available in heavy stock');
  strengths.push('Same-day dispatch for stock items');
  if ((product.industries || []).includes('food-pharma')) strengths.push('Food-grade & hygienic finish');
  if ((product.industries || []).includes('marine')) strengths.push('Superior corrosion resistance');
  if ((product.industries || []).includes('electrical')) strengths.push('High conductivity guaranteed');

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
          style={{ background: 'rgba(5, 7, 12, 0.8)', backdropFilter: 'blur(8px)' }}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-gray-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl w-full max-w-3xl max-h-[92dvh] flex flex-col border border-gray-800 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
          >
            {/* Close button — always pinned at top-right */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-11 h-11 rounded-xl bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer border border-white/10"
            >
              <HiXMark size={20} />
            </button>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto" data-lenis-prevent>
              {/* Header with image */}
              <div className="relative">
                <div className="h-1 w-full" style={{ background: product.categoryGradient || categoryColor }} />
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="w-full md:w-5/12 h-52 sm:h-64 md:h-auto relative overflow-hidden bg-gray-800/50 border-b md:border-b-0 md:border-r border-gray-800 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      onError={(e) => { e.target.src = product.coverImage; }}
                    />
                  </div>

                  {/* Info column */}
                  <div className="flex-1 min-w-0 p-5 sm:p-6 md:p-8">
                    {/* Category + Grade + Stock Status */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3 md:pr-12">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span
                          className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide text-white"
                          style={{ background: categoryColor }}
                        >
                          {section?.label || product.category}
                        </span>
                        {product.grade && (
                          <span
                            className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide text-gray-900"
                            style={{ background: accent, boxShadow: `0 0 12px ${accent}40` }}
                          >
                            {product.grade}
                          </span>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold flex-shrink-0 whitespace-nowrap self-start sm:self-center ${
                          product.inStock === false ? 'text-red-400' : 'text-emerald-400'
                        }`}
                      >
                        <span className="relative flex h-2 w-2 flex-shrink-0">
                          {product.inStock !== false && (
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/40" />
                          )}
                          <span
                            className={`relative inline-flex rounded-full h-2 w-2 ${
                              product.inStock === false ? 'bg-red-400' : 'bg-emerald-400'
                            }`}
                          />
                        </span>
                        <span>{product.inStock === false ? 'Out of Stock' : 'In Stock'}</span>
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="font-display font-bold text-white text-xl md:text-2xl leading-tight mb-2 break-words">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-5">
                      {product.description}
                    </p>

                    {/* Specs table */}
                    <div className="mb-5 rounded-xl border border-gray-800 overflow-hidden bg-gray-800/50">
                      <div className="px-4 py-2 bg-gray-900/80 text-xs font-bold uppercase tracking-wide text-gray-500 border-b border-gray-800">
                        Specifications
                      </div>
                      <div className="divide-y divide-gray-800/60">
                        {(product.specs || []).map((spec, i) => (
                          <div key={i} className="px-4 py-3 text-sm text-gray-300 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: categoryColor }} />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1da851] transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"
                      >
                        <FaWhatsapp size={18} /> Enquire on WhatsApp
                      </a>
                      <a
                        href="#contact"
                        onClick={onClose}
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg active:scale-95"
                        style={{ background: product.categoryGradient || categoryColor }}
                      >
                        Get Quote <HiArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Where It's Used */}
              {(product.industries || []).length > 0 && (
                <div className="px-5 sm:px-6 md:px-8 py-6 border-t border-gray-800/50">
                  <h4 className="font-display font-semibold text-white text-sm mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px]"
                      style={{ background: categoryColor }}>📍</span>
                    Where It's Used
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(product.industries || []).map((ind) => {
                      const meta = industryMeta[ind];
                      if (!meta) return null;
                      return (
                        <div key={ind} className="flex items-start gap-3 p-3 rounded-xl bg-gray-800/50 border border-gray-800 hover:border-gray-700 transition-colors">
                          <span className="text-xl flex-shrink-0 mt-0.5">{meta.icon}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-white">{meta.label}</div>
                            <div className="text-[10px] text-gray-500 leading-relaxed mt-0.5">{meta.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Why Choose This */}
              <div className="px-5 sm:px-6 md:px-8 py-6 border-t border-gray-800/50 bg-gray-900/40">
                <h4 className="font-display font-semibold text-white text-sm mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px]"
                    style={{ background: categoryColor }}>✓</span>
                  Why Choose This Product
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {strengths.slice(0, 4).map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[8px] font-bold text-white"
                        style={{ background: categoryColor }}>✓</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div className="px-5 sm:px-6 md:px-8 py-6 border-t border-gray-800/50">
                  <h4 className="font-display font-semibold text-white text-sm mb-4">Related Products</h4>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {relatedProducts.map((rp) => (
                      <button
                        type="button"
                        key={rp.id}
                        className="flex-shrink-0 w-36 rounded-xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-colors cursor-pointer bg-gray-900/50 text-left"
                        onClick={() => {}}
                      >
                        <div className="h-24 overflow-hidden">
                          <img src={rp.image} alt={rp.name} className="w-full h-full object-cover" loading="lazy"
                            onError={(e) => { e.target.src = rp.coverImage; }} />
                        </div>
                        <div className="p-2">
                          <div className="text-[10px] font-semibold text-white line-clamp-2 leading-tight">{rp.name}</div>
                          {rp.grade && <div className="text-[9px] text-gray-500 mt-0.5">{rp.grade}</div>}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
