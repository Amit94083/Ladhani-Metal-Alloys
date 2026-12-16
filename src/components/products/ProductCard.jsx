'use client';

import { memo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight, HiPlus, HiCheck, HiEye } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { industryMeta } from '@/data/products';

const WHATSAPP_NUMBER = '919426877168';

function ProductCard({ product, index, onQuickView, onAddEnquiry, isInEnquiry }) {
  const cardRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const categoryColor = product.categoryColor || '#1e3a5f';
  const accent = product.accent || categoryColor;
  const visibleIndustries = (product.industries || []).slice(0, 3);
  const extraCount = (product.industries || []).length - 3;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi, I'm interested in:\n\n*${product.name}*\nGrade: ${product.grade || 'Standard'}\n\nPlease share best price and availability.`
  )}`;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.15), ease: [0.22, 1, 0.36, 1] }}
      className="product-card group relative flex flex-col h-full bg-gray-900/40 rounded-2xl overflow-hidden border border-gray-800 cursor-pointer backdrop-blur-sm"
      onClick={() => onQuickView(product)}
    >
      {/* Gradient Accent Bar */}
      <div className="h-1 w-full flex-shrink-0" style={{
        background: `linear-gradient(135deg, ${categoryColor}33, ${categoryColor}11, ${categoryColor}33)`,
      }} />

      {/* Quick View badge */}
      <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-0">
        <HiEye className="text-white" size={14} />
      </div>

      {/* Image */}
      <div className="relative overflow-hidden h-44 sm:h-48 w-full flex-shrink-0">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse" style={{
            background: `linear-gradient(135deg, ${categoryColor}22, ${categoryColor}11, ${categoryColor}22)`
          }} />
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            // Fallback to section cover if the product image is missing
            e.target.src = product.coverImage;
          }}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <div className="product-shine absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Grade chip + Stock badge row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          {product.grade && (
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide"
              style={{ background: `${categoryColor}22`, color: accent }}>
              {product.grade}
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-semibold flex-shrink-0 whitespace-nowrap ml-auto ${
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

        {/* Product name */}
        <h4 className="font-display font-semibold text-white text-sm sm:text-base leading-snug mb-1.5 line-clamp-2 group-hover:text-accent transition-colors duration-300">
          {product.name}
        </h4>

        {/* Specs (first 2) */}
        <div className="flex flex-wrap gap-1 mb-3">
          {(product.specs || []).slice(0, 2).map((spec) => (
            <span key={spec} className="px-2 py-0.5 rounded-md text-[10px] font-medium text-gray-500 bg-gray-800 border border-gray-700">
              {spec}
            </span>
          ))}
        </div>

        {/* USED IN row */}
        {visibleIndustries.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 mb-3 pb-3 border-b border-gray-800">
            <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500 mr-1">Used in:</span>
            {visibleIndustries.map((ind) => {
              const meta = industryMeta[ind];
              return meta ? (
                <span key={ind} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-medium bg-gray-800 text-gray-400 border border-gray-700">
                  <span className="text-[10px]">{meta.icon}</span>
                  {meta.label}
                </span>
              ) : null;
            })}
            {extraCount > 0 && (
              <span className="text-[9px] font-medium text-gray-500">+{extraCount} more</span>
            )}
          </div>
        )}

        {/* CTA row */}
        <div className="mt-auto flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 active:scale-95"
            style={{ background: product.categoryGradient || categoryColor }}
          >
            Get Quote <HiArrowRight size={12} />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform duration-200 flex-shrink-0"
            title="Enquire on WhatsApp"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
          >
            <FaWhatsapp size={16} />
          </a>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddEnquiry(product);
            }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 flex-shrink-0 cursor-pointer ${
              isInEnquiry
                ? 'bg-emerald-500 text-white scale-95'
                : 'bg-gray-800 text-gray-400 border border-gray-700 hover:bg-gray-700 hover:text-white hover:scale-105'
            }`}
            title={isInEnquiry ? 'Added to enquiry' : 'Add to enquiry list'}
            aria-label={isInEnquiry ? `Added ${product.name} to enquiry list` : `Add ${product.name} to enquiry list`}
          >
            {isInEnquiry ? <HiCheck size={15} /> : <HiPlus size={15} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default memo(ProductCard);
