import { motion, AnimatePresence } from 'framer-motion';
import logo from '@/assets/logo.png';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#FFFFFF' }}
        >
          {/* Radial glow behind logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2.5, opacity: 0.25 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute w-[400px] h-[400px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(204, 20, 20, 0.08) 0%, transparent 70%)' }}
          />

          {/* Spinning ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 0.15, scale: 1.4, rotate: 360 }}
            transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
            className="absolute w-[320px] h-[320px] rounded-full border-[2px] border-[#CC1414]/20"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: 30 }}
            animate={{ opacity: 0.08, scale: 1.7, rotate: -360 }}
            transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
            className="absolute w-[320px] h-[320px] rounded-full border border-[#CC1414]/10"
          />

          {/* Logo card */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Logo image with shimmer */}
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={logo}
                alt="Ladhani Metal Alloys"
                className="w-60 sm:w-80 md:w-96 object-contain select-none"
                draggable="false"
              />
              {/* Shimmer sweep over logo */}
              <motion.div
                initial={{ x: '-120%' }}
                animate={{ x: '220%' }}
                transition={{
                  duration: 1.1,
                  ease: 'easeInOut',
                  delay: 0.5,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%)',
                  transform: 'skewX(-15deg)',
                }}
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-5 text-gray-500 text-xs sm:text-sm tracking-[0.3em] uppercase font-medium"
            >
              Stockists &amp; Suppliers of Metal Alloys
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 w-64 sm:w-72 h-[3px] bg-gray-100 rounded-full overflow-hidden"
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #AA0000, #CC1414)' }}
              />
            </motion.div>
          </motion.div>

          {/* Bottom metallic sheen strip */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 h-1 origin-left"
            style={{
              background: 'linear-gradient(90deg, #AA0000, #ffffff40, #AA0000)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
