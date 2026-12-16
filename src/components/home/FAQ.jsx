import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiMinus } from 'react-icons/hi';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqItems } from '@/data/faq';
import { fadeInUp, staggerContainer } from '@/animations/variants';

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-accent/40 shadow-md shadow-accent/5' : 'border-gray-200'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left bg-white hover:bg-bg transition-colors group"
      >
        <span className={`font-medium text-base transition-colors ${isOpen ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>
          {item.question}
        </span>
        <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-accent text-white rotate-0' : 'bg-gray-100 text-gray-500 group-hover:bg-accent/10 group-hover:text-accent'
        }`}>
          {isOpen ? <HiMinus size={14} /> : <HiPlus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-secondary text-sm leading-relaxed border-t border-gray-100 pt-4">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  return (
    <section id="faq" className="section-padding bg-bg relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our products, processes, and services."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-3"
        >
          {faqItems.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
