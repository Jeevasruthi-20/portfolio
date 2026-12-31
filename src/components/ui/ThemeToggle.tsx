import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('light', !dark);
  }, [dark]);

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => setDark((d) => !d)}
      className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
      style={{
        background: dark
          ? 'rgba(59,130,246,0.15)'
          : 'rgba(251,191,36,0.15)',
        border: `1px solid ${dark ? 'rgba(59,130,246,0.3)' : 'rgba(251,191,36,0.3)'}`,
      }}
      aria-label="Toggle dark/light mode"
      title="Toggle theme"
    >
      <motion.div
        key={dark ? 'moon' : 'sun'}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.3 }}
      >
        {dark ? (
          <FiMoon className="w-4 h-4 text-blue-400" />
        ) : (
          <FiSun className="w-4 h-4 text-yellow-400" />
        )}
      </motion.div>
    </motion.button>
  );
}
