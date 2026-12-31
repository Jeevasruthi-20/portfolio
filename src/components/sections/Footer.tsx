import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const socials = [
  { icon: FiGithub, href: 'https://github.com/Jeevasruthi-20', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/jeevasruthi', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/mauBiCV7o7/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:jeevasruthi20@gmail.com', label: 'Email' },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative pt-16 pb-10"
      style={{
        background: '#120b08',
        borderTop: '1px solid rgba(223, 191, 152, 0.16)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="text-center md:text-left">
            <div className="font-editorial text-3xl text-[#dfbf98] mb-1">
              Jeevasruthi S
            </div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#a89585]">
              Full Stack Developer · AI Enthusiast · Data Analyst
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-[11px] tracking-[0.18em] uppercase no-underline transition-colors text-[#b8a697] hover:text-[#dfbf98] cursor-pointer"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -2 }}
                className="w-9 h-9 rounded-full flex items-center justify-center no-underline transition-all border border-[#dfbf98]/25 text-[#c4b2a1] hover:border-[#dfbf98] hover:text-[#dfbf98] bg-[#1a100b]"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="editorial-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#8f7d6e] text-center md:text-left">
            © {new Date().getFullYear()} Jeevasruthi S. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#7f6d5e]">
            Crafted with clarity &amp; purpose
          </p>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            whileHover={{ y: -2 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-11 h-11 flex items-center justify-center z-40 cursor-pointer border border-[#dfbf98] bg-[#dfbf98] text-[#120b08] shadow-xl hover:bg-[#ebd0ad] transition-colors"
            aria-label="Back to top"
          >
            <FiArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
