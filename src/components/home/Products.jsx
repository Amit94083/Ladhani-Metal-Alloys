'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HiArrowRight,
  HiMagnifyingGlass,
  HiXMark,
  HiClipboardDocument,
} from 'react-icons/hi2';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { productSections, industryMeta, industryFilters } from '@/data/products';
import { yearsOfExperience } from '@/data/navigation';
import ProductCard from '@/components/products/ProductCard';
import ProductModal from '@/components/products/ProductModal';
import EnquiryDrawer from '@/components/products/EnquiryDrawer';
import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_NUMBER = '919426877168';

const allProductsCategory = { id: 'all', label: 'All Products', emoji: '📦' };

// Metal family chips shown at top — one per material section
const metalFamilies = [
  { id: 'ms', label: 'Mild Steel (MS)', emoji: '🔩' },
  { id: 'pipes', label: 'GP / GI / Hot Dip', emoji: '🚰' },
  { id: 'alloy', label: 'Alloy Steel', emoji: '⚙️' },
  { id: 'stainless', label: 'Stainless Steel (SS)', emoji: '✨' },
  { id: 'copper', label: 'Copper', emoji: '🟤' },
  { id: 'brass', label: 'Brass', emoji: '🟡' },
  { id: 'aluminium', label: 'Aluminium', emoji: '🔘' },
  { id: 'bronze', label: 'Bronze & Gun Metal', emoji: '🏺' },
  { id: 'sheets', label: 'Sheets & Coils', emoji: '🏗️' },
  { id: 'roofing', label: 'Roofing Sheets', emoji: '🏠' },
];

const sortedMetalFamilies = [...metalFamilies].sort((a, b) =>
  a.label.localeCompare(b.label)
);

const sortedCategories = [
  allProductsCategory,
  ...sortedMetalFamilies.filter((category) => category.label !== 'All Products'),
];

const sortedIndustryFilters = [...industryFilters].sort((a, b) =>
  (industryMeta[a]?.label || a).localeCompare(industryMeta[b]?.label || b)
);

function StatItem({ value, suffix = '', label }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref} className="text-center flex flex-col items-center justify-center gap-0.5 px-2">
      <div className="font-display font-bold text-3xl sm:text-4xl text-accent">
        {inView ? <CountUp end={value} duration={2.5} /> : '0'}{suffix}
      </div>
      <div className="text-[10px] sm:text-xs text-secondary font-medium tracking-wider uppercase">
        {label}
      </div>
    </div>
  );
}

export default function Products({ scrollTo, categoryTrigger }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [enquiryList, setEnquiryList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showEnquiry, setShowEnquiry] = useState(false);

  const filterBarRef = useRef(null);
  const productSectionRef = useRef(null);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const allProducts = useMemo(() =>
    productSections.flatMap(section =>
      section.products.map(p => ({
        ...p,
        category: section.id,
        sectionLabel: section.label,
        categoryColor: section.color,
        categoryGradient: section.gradient,
        shortLabel: section.shortLabel,
        accent: section.accent,
        coverImage: section.coverImage,
      }))
    ),
  []);

  const totalProducts = allProducts.length;
  const hasActiveFilter = selectedCategory !== null || Boolean(activeIndustry) || Boolean(searchQuery.trim());

  const filteredProducts = useMemo(() => {
    if (!hasActiveFilter) {
      return [];
    }
    let filtered =
      selectedCategory === null || selectedCategory === 'all'
        ? allProducts
        : allProducts.filter(p => p.category === selectedCategory);

    if (activeIndustry) {
      filtered = filtered.filter(p => (p.industries || []).includes(activeIndustry));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.grade || '').toLowerCase().includes(q) ||
        (p.usedIn || '').toLowerCase().includes(q) ||
        (p.industries || []).some(ind => (industryMeta[ind]?.label || '').toLowerCase().includes(q)) ||
        (p.specs || []).some(s => s.toLowerCase().includes(q))
      );
    }
    return filtered;
  }, [allProducts, hasActiveFilter, selectedCategory, activeIndustry, searchQuery]);

  const addToEnquiry = useCallback((product) => {
    setEnquiryList(prev =>
      prev.find(p => p.id === product.id) ? prev : [...prev, product]
    );
  }, []);

  const removeFromEnquiry = useCallback((productId) => {
    setEnquiryList(prev => prev.filter(p => p.id !== productId));
  }, []);

  const isInEnquiry = useCallback((productId) => {
    return enquiryList.some(p => p.id === productId);
  }, [enquiryList]);

  const clearEnquiry = useCallback(() => setEnquiryList([]), []);

  const sectionForCategory = (cat) => productSections.find(s => s.id === cat);

  const handleCategoryClick = useCallback((category) => {
    setSelectedCategory(category);
    setActiveIndustry(null);

    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      const target = productSectionRef.current;
      if (!target) return;
      if (scrollTo) {
        scrollTo(target, { offset: -96 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }, [scrollTo]);

  const activeSection = sectionForCategory(selectedCategory);

  useEffect(() => {
    if (categoryTrigger?.category) {
      handleCategoryClick(categoryTrigger.category);
    }
  }, [categoryTrigger, handleCategoryClick]);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════════════
          DARK PREMIUM PRODUCTS SECTION
      ════════════════════════════════════════════════════════════════════════════ */}
      <section id="products" className="relative overflow-hidden bg-[#0b1f33]">
        {/* Deep background glows */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #cc141422 0%, transparent 60%)', transform: 'translate(25%, -25%)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-12 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #1e3a5f1a 0%, transparent 60%)', transform: 'translate(-20%, 30%)' }} />

        <div className="relative z-10">
          {/* ═════════════════════════════════════════════════════════════════════════
              HEADER
          ═════════════════════════════════════════════════════════════════════════ */}
          <div className="pt-20 sm:pt-24 md:pt-32 pb-10 px-5 sm:px-6 md:px-8 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* Pill label */}
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block mb-5 px-6 py-2 text-xs font-semibold tracking-[0.2em] uppercase rounded-full bg-accent/10 text-accent border border-accent/20 backdrop-blur-sm"
              >
                Our Product Range
              </motion.span>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white leading-tight tracking-tight mb-6 sm:mb-8"
              >
                Built for strength. <br />
                <span className="text-accent">Designed for industry.</span>
              </motion.h2>

              {/* Subhead */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto mb-12 sm:mb-16 leading-relaxed"
              >
                Stockists & suppliers of ferrous &amp; non-ferrous metals — every product held in heavy stock, ready for
                immediate dispatch across India.
              </motion.p>

              {/* Animated Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8 max-w-3xl mx-auto"
              >
                <StatItem value={totalProducts} suffix="+" label="Products" />
                <StatItem value={productSections.length} label="Material Families" />
                <StatItem value={yearsOfExperience} suffix="+" label="Years Experience" />
                <StatItem value={99} suffix="%" label="Genuine Brands" />
              </motion.div>
            </motion.div>

            {/* ══════════════════════════════════════════════════════════════════════
                METAL FAMILY CARDS — BIG WOW CARDS AT TOP
            ═══════════════════════════════════════════════════════════════════════ */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-10 sm:mt-12 pb-12 sm:pb-16"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 min-[1025px]:grid-cols-4 gap-5 sm:gap-6">
                {sortedMetalFamilies.map((fam) => {
                  const section = productSections.find(s => s.id === fam.id);
                  const isActive = selectedCategory === fam.id;
                  const productCount = section?.products.length || 0;
                  return (
                    <button
                      key={fam.id}
                      data-cat={fam.id}
                      onClick={() => handleCategoryClick(fam.id)}
                      className={`relative w-full h-full flex flex-col text-left group cursor-pointer rounded-3xl overflow-hidden border transition-all duration-300 ${
                        isActive
                          ? 'border-accent/50 shadow-2xl shadow-accent/25 scale-[1.02]'
                          : 'border-gray-800/60 bg-gray-900/40 hover:border-gray-600 hover:bg-gray-900/60 hover:-translate-y-1 hover:shadow-lg'
                      }`}
                    >
                      {/* Cover image */}
                      <div className="relative h-36 sm:h-40 md:h-44 w-full overflow-hidden">
                        <img
                          src={section?.coverImage}
                          alt={`${section?.label} family`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent" />
                      </div>

                      {/* Overlay content */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col w-full">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-gray-800/80 backdrop-blur-sm border border-gray-700 text-[10px] font-bold uppercase tracking-wider text-gray-300">
                            <span className="text-[12px]">{fam.emoji}</span>
                            {fam.label.split(' ')[0]}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white/90 ${
                            section && section.products.some(p => p.bestSeller) ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-gray-700 text-gray-400 border-gray-600'
                          }`}>
                            {productCount}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-white text-sm sm:text-base leading-snug mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                          {fam.label}
                        </h4>
                        <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed line-clamp-2 mb-3">
                          {section?.tagline}
                        </p>

                        {/* Badge row */}
                        <div className="mt-auto flex gap-2 text-[10px]">
                          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg ${
                            isActive ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-gray-800 text-gray-500 border-gray-700'
                          }`}>
                            📦 {productCount}
                          </span>
                          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg ${
                            isActive ? 'bg-white/10 text-white border border-white/20' : 'bg-gray-800 text-gray-500 border-gray-700'
                          }`}>
                            Available
                          </span>
                        </div>
                      </div>

                      {/* Active indicator */}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* ══════════════════════════════════════════════════════════════════════
                SEARCH BAR
            ═══════════════════════════════════════════════════════════════════════ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="max-w-xl mx-auto mt-10 sm:mt-16 mb-10"
            >
              <div className="relative">
                <HiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder="Search products, grades, sizes, applications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-10 py-4 rounded-2xl bg-gray-900/50 border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-300"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer"
                  >
                    <HiXMark size={14} className="text-white/60" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* ════════════════════════════════════════════════════════════════════════
              CATEGORY NAVIGATION
          ═════════════════════════════════════════════════════════════════════════ */}
          <div className="md:sticky md:top-0 z-30 bg-[#0b1f33]/95 backdrop-blur-xl border-y border-gray-800/70 shadow-lg">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-4 sm:py-5">
              <div
                ref={filterBarRef}
                className="flex flex-wrap items-center gap-2 sm:gap-2.5"
              >
                {sortedCategories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const isAll = cat.id === 'all';
                  return (
                    <button
                      key={cat.id}
                      data-cat={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-accent text-white shadow-lg shadow-accent/30 border border-accent'
                          : 'bg-[#0f263e]/90 text-gray-300 border border-gray-700/70 hover:border-gray-500 hover:text-white hover:bg-[#15314f]'
                      }`}
                    >
                      <span className="text-sm leading-none">{cat.emoji}</span>
                      <span>{cat.label}</span>
                      {isAll && (
                        <span className={`inline-block ml-0.5 text-[11px] font-semibold ${
                          isActive ? 'text-white/90' : 'text-gray-400'
                        }`}>
                          ({totalProducts})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════════════════════
              INDUSTRY / APPLICATION FILTER
          ═════════════════════════════════════════════════════════════════════════ */}
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 pt-7 sm:pt-9 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex-shrink-0">
                Shop by use
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {sortedIndustryFilters.map((ind) => {
                  const meta = industryMeta[ind];
                  if (!meta) return null;
                  const isActive = activeIndustry === ind;
                  return (
                    <button
                      key={ind}
                      onClick={() => setActiveIndustry(isActive ? null : ind)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'text-white shadow-lg border border-transparent'
                          : 'bg-[#0f263e]/80 text-gray-300 border border-gray-700/70 hover:border-gray-500 hover:bg-[#15314f] hover:text-white'
                      }`}
                      style={isActive ? { background: meta.color } : undefined}
                    >
                      <span className="text-xs leading-none">{meta.icon}</span>
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Helper hint */}
            {!hasActiveFilter && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-5 sm:mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">Not sure which metal to pick?</p>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      Select a category or application above (e.g. Plumbing, Food &amp; Pharma) and we'll show you the best
                      products for your needs. You can also type your use case in the search bar.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* ════════════════════════════════════════════════════════════════════════
              PRODUCT GRID
          ═════════════════════════════════════════════════════════════════════════ */}
          <div ref={productSectionRef} className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-10 sm:py-14 scroll-mt-24">
            {/* Active filter info bar */}
            {hasActiveFilter && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between gap-3 mb-8 sm:mb-12 px-5 py-4 rounded-2xl bg-gray-900/60 border border-gray-800 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <p className="text-sm text-gray-300">
                    Showing <span className="font-bold text-white">{filteredProducts.length}</span> product{filteredProducts.length === 1 ? '' : 's'}
                    {selectedCategory && selectedCategory !== 'all' && (
                      <span className="ml-2"> in <span className="font-semibold text-accent">{activeSection?.label}</span></span>
                    )}
                    {selectedCategory === 'all' && (
                      <span className="ml-2"> in <span className="font-semibold text-accent">All Products</span></span>
                    )}
                    {activeIndustry && (
                      <span className="ml-2"> for <span className="font-semibold" style={{ color: industryMeta[activeIndustry]?.color }}>
                        {industryMeta[activeIndustry]?.icon} {industryMeta[activeIndustry]?.label}
                      </span></span>
                    )}
                    {searchQuery && (
                      <span className="ml-2"> matching "<span className="font-semibold text-accent">{searchQuery}</span>"</span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => { setSelectedCategory(null); setActiveIndustry(null); setSearchQuery(''); }}
                  className="text-xs font-medium text-accent hover:text-accent/90 flex-shrink-0 px-3 py-1 rounded-md hover:bg-accent/10 transition-colors cursor-pointer"
                >
                  Clear filters
                </button>
              </motion.div>
            )}

            {/* Placeholder / Grid */}
            {!hasActiveFilter ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20 sm:py-28 px-6 rounded-3xl bg-[#0f263e]/40 border border-gray-800/80"
              >
                <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5 text-3xl">
                  📦
                </div>
                <h3 className="font-display font-semibold text-white text-lg sm:text-xl mb-2">
                  Please select a product category to explore available products.
                </h3>
                <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
                  Choose any material family above or click All Products to browse our full stock.
                </p>
              </motion.div>
            ) : filteredProducts.length > 0 ? (
              <div
                key={`${selectedCategory}-${activeIndustry}-${searchQuery}`}
                className="grid grid-cols-1 sm:grid-cols-2 min-[1025px]:grid-cols-4 gap-5 sm:gap-6 lg:gap-8"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={setSelectedProduct}
                    onAddEnquiry={addToEnquiry}
                    isInEnquiry={isInEnquiry(product.id)}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24 sm:py-32"
              >
                <div className="w-24 h-24 rounded-3xl bg-gray-800/50 flex items-center justify-center mx-auto mb-6 text-4xl sm:text-5xl border border-gray-800">🔍</div>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl mb-2">
                  No products found in this category
                </h3>
                <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-xs mx-auto leading-relaxed">
                  Try adjusting your search or filters to discover more products.
                </p>
                <button
                  onClick={() => { setSelectedCategory('all'); setActiveIndustry(null); setSearchQuery(''); }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-accent bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <HiArrowRight size={14} /> View All Products
                </button>
              </motion.div>
            )}
          </div>

          {/* ════════════════════════════════════════════════════════════════════════
              TRUST STRIP
          ═════════════════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 sm:mt-24"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-8 border-t border-gray-800/50">
              <div className="flex items-center justify-center gap-8 sm:gap-12 overflow-x-auto scrollbar-hide py-4">
                <TrustBadge icon="✅" text="ISI / ISO Certified" />
                <TrustBadge icon="🏷️" text="Genuine Brands" />
                <TrustBadge icon="💰" text="Bulk Discounts" />
                <TrustBadge icon="🚚" text="Same-Day Dispatch" />
                <TrustBadge icon="🇮🇳" text="Pan-India Delivery" />
              </div>
            </div>
          </motion.div>

          {/* ═════════════════════════════════════════════════════════════════════════
              BOTTOM CTA BANNER
          ═════════════════════════════════════════════════════════════════════════ */}
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 py-16 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden relative bg-[#081424] border border-gray-800"
            >
              {/* Metallic shimmer overlay */}
              <div className="absolute inset-0 shimmer pointer-events-none opacity-20" />

              <div className="relative px-8 py-10 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div>
                  <h3 className="font-display font-bold text-white text-xl sm:text-2xl md:text-3xl mb-3 leading-tight">
                    Don't see what you need?
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base max-w-lg leading-relaxed">
                    We source all types of ferrous &amp; non-ferrous metals. Custom sizes, special grades — bulk orders
                    welcome with pan-India delivery.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-accent text-white hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 active:scale-95 shadow-lg"
                  >
                    Request Custom Quote <HiArrowRight size={15} />
                  </a>
                  <a
                    href="tel:+919426877168"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border-2 border-white/40 text-white hover:border-white hover:bg-white/10 transition-all duration-300"
                  >
                    📞 Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════════
            MODAL + ENQUIRY DRAWER
        ═══════════════════════════════════════════════════════════════════════════ */}
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />

        <EnquiryDrawer
          items={enquiryList}
          isOpen={showEnquiry}
          onToggle={() => setShowEnquiry(prev => !prev)}
          onRemove={removeFromEnquiry}
          onClear={clearEnquiry}
        />
      </section>
    </>
  );
}

function TrustBadge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-300 font-medium whitespace-nowrap">
      <span className="text-base">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
