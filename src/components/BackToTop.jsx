import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronUp } from 'react-icons/hi';

export default function BackToTop({ scrollTo }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    if (scrollTo) {
      scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="fixed bottom-[132px] right-3 sm:bottom-[156px] sm:right-5 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary text-white shadow-xl shadow-primary/20 flex items-center justify-center hover:bg-accent transition-colors duration-300 cursor-pointer"
          aria-label="Back to top"
        >
          <HiChevronUp size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
