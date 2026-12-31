import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 320);
          return 100;
        }
        return prev + Math.random() * 18 + 8;
      });
    }, 65);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#120b08' }}
        >
          {/* Warm ambient vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, rgba(156,75,39,0.16) 0%, transparent 60%)',
            }}
          />

          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative mb-8 w-20 h-20 flex items-center justify-center border border-[#dfbf98]/40"
          >
            <span className="font-editorial text-4xl font-medium tracking-wider text-[#dfbf98]">
              JS
            </span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-2 border border-[#dfbf98]/20"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-editorial text-3xl tracking-wide text-[#f4ece3] mb-2"
          >
            Jeevasruthi S
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="eyebrow mb-10"
          >
            Full Stack · AI · Data Analytics
          </motion.p>

          {/* Hairline progress bar */}
          <div className="w-56">
            <div className="h-px w-full bg-[#dfbf98]/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#dfbf98]"
                style={{ width: `${Math.min(progress, 100)}%`, transition: 'width 0.1s ease' }}
              />
            </div>
            <div className="mt-2.5 flex justify-between text-[10px] tracking-[0.2em] uppercase text-[#8f7d6e]">
              <span>Portfolio</span>
              <span>{Math.min(Math.round(progress), 100)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
