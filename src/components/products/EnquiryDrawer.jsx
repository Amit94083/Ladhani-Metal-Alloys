'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HiXMark, HiTrash, HiClipboardDocument } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_NUMBER = '919426877168';

export default function EnquiryDrawer({ items, isOpen, onToggle, onRemove, onClear }) {
  const itemCount = items.length;

  const sendBulkEnquiry = () => {
    if (itemCount === 0) return;
    const productList = items
      .map((p, i) => `${i + 1}. *${p.name}* (${p.grade || 'Standard'})`)
      .join('\n');
    const message = `Hi, I'm interested in the following ${itemCount} products:\n\n${productList}\n\nPlease share best prices and availability for all items. Bulk order.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating trigger button */}
      {itemCount > 0 && (
        <motion.button
          type="button"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          onClick={onToggle}
          className="fixed bottom-4 left-3 sm:bottom-6 sm:left-5 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent text-white shadow-xl shadow-accent/40 flex items-center justify-center hover:scale-105 transition-transform duration-300 cursor-pointer ring-4 ring-accent/20"
          title="View Enquiry List"
          aria-label="View Enquiry List"
        >
          <HiClipboardDocument size={22} />
          {/* Badge */}
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gray-900 text-accent text-xs font-bold flex items-center justify-center shadow-md border-2 border-accent">
            {itemCount}
          </span>
        </motion.button>
      )}

      {/* Drawer overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onToggle}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm"
              data-lenis-prevent
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[56] w-full max-w-sm bg-gray-900 shadow-2xl flex flex-col border-l border-gray-800 backdrop-blur-md"
              data-lenis-prevent
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
                <div>
                  <h3 className="font-display font-bold text-white text-base">Enquiry List</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">{itemCount} product{itemCount !== 1 ? 's' : ''} added</p>
                </div>
                <button type="button" onClick={onToggle} aria-label="Close enquiry drawer" className="w-11 h-11 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer text-gray-300 hover:text-white">
                  <HiXMark size={18} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-5 py-4" data-lenis-prevent>
                {itemCount === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mb-4 text-2xl border border-gray-800">📋</div>
                    <p className="font-semibold text-white text-sm mb-1">No products added</p>
                    <p className="text-[10px] text-gray-500">Click the + button on any product card to add it here</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/50 border border-gray-800">
                        <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-800">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy"
                            onError={(e) => { e.target.src = item.coverImage; }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-white line-clamp-1">{item.name}</div>
                          <div className="text-[9px] text-gray-500 mt-0.5">{item.grade || 'Standard Grade'}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name} from enquiry list`}
                          className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer flex-shrink-0 text-gray-500 hover:text-white hover:bg-gray-700"
                        >
                          <HiTrash size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {itemCount > 0 && (
                <div className="px-5 py-4 border-t border-gray-800 bg-gray-900/80 backdrop-blur">
                  <button
                    onClick={sendBulkEnquiry}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1da851] transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95 mb-2 cursor-pointer"
                  >
                    <FaWhatsapp size={18} /> Send Bulk Enquiry on WhatsApp
                  </button>
                  <a
                    href="#contact"
                    onClick={onToggle}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-all duration-300 active:scale-95"
                  >
                    Send via Contact Form
                  </a>
                  <button
                    onClick={onClear}
                    className="w-full mt-2 text-[10px] text-gray-500 hover:text-red-400 transition-colors cursor-pointer py-1"
                  >
                    Clear all items
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
