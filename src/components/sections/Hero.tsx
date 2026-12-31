import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiAward,
  FiBookOpen,
  FiArrowDownRight,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/Jeevasruthi-20', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/jeevasruthi', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/mauBiCV7o7/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:jeevasruthi20@gmail.com', label: 'Email' },
];

const heroStats = [
  { value: '3+', label: 'projects built' },
  { value: '7.82', label: 'current CGPA' },
  { value: '3', label: 'certifications' },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24"
      style={{
        background:
          'radial-gradient(circle at 64% 42%, rgba(156,75,39,0.28) 0%, rgba(45,25,16,0.45) 36%, #120b08 72%)',
      }}
    >
      {/* Subtle warm editorial grid/grain */}
      <div className="absolute inset-0 editorial-grain opacity-40 pointer-events-none" />

      {/* Main editorial spread */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 flex-1 grid lg:grid-cols-12 gap-10 lg:gap-6 items-end pt-10 md:pt-14">
        {/* Left column: Eyebrow, Serif Display Headline, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-5 pb-8 lg:pb-16 text-center lg:text-left"
        >
          <p className="eyebrow mb-6">( Jeevasruthi S )</p>

          <h1 className="font-editorial text-[clamp(3rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#f4ece3] mb-6">
            <span className="text-[#dfbf98]">Full Stack,</span> AI,
            <br />
            and <span className="text-[#dfbf98]">Data</span>{' '}
            <span className="italic font-normal">Analyst</span>
          </h1>

          <p className="text-sm md:text-base text-[#c4b2a1] leading-relaxed max-w-md mx-auto lg:mx-0 mb-9 font-light">
            Final-year B.Tech IT student building thoughtful web applications,
            data analytics dashboards, and intelligent digital experiences.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="/resume.pdf"
              download
              className="btn-editorial-primary no-underline"
            >
              <FiDownload className="w-3.5 h-3.5" />
              Download Resume
            </a>
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-editorial-outline"
            >
              View Projects
              <FiArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Center column: Editorial monogram emblem (no photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex justify-center items-center self-center py-8 lg:py-16"
        >
          {/* Warm ambient glow */}
          <div
            className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(176,84,40,0.28) 0%, rgba(156,75,39,0.09) 48%, transparent 72%)',
              filter: 'blur(36px)',
            }}
          />

          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            {/* Outer rotating hairline ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-[#dfbf98]/18"
              style={{ borderStyle: 'dashed' }}
            />
            {/* Inner static hairline ring */}
            <div className="absolute inset-5 rounded-full border border-[#dfbf98]/28" />
            {/* Fine square frame */}
            <div className="absolute inset-11 border border-[#dfbf98]/18 rotate-45" />

            {/* Monogram center */}
            <div className="relative z-10 text-center">
              <span className="font-editorial text-7xl md:text-8xl font-normal tracking-wider text-[#dfbf98] block leading-none">
                JS
              </span>
              <span className="block w-10 h-px bg-[#dfbf98]/50 mx-auto my-3" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#c4b2a1]">
                Portfolio · 2026
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right column: Vertical minimalist stat stack */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="lg:col-span-2 pb-10 lg:pb-16 flex flex-row lg:flex-col items-center lg:items-end justify-center gap-8 lg:gap-9 text-center lg:text-right"
        >
          <div className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center border border-[#dfbf98]/40 text-[#dfbf98] mb-1">
            <FiAward className="w-4 h-4" />
          </div>

          {heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-editorial text-3xl md:text-4xl font-medium text-[#dfbf98] leading-none">
                {stat.value}
              </div>
              <div className="text-[11px] tracking-[0.14em] uppercase text-[#a89585] mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Hero Contact Strip */}
      <div
        className="relative z-20 border-t"
        style={{
          borderColor: 'rgba(223, 191, 152, 0.14)',
          background: 'rgba(18, 11, 8, 0.82)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Contact info */}
          <div className="flex items-center justify-center md:justify-start gap-4">
            <span className="w-10 h-10 rounded-full border border-[#dfbf98]/35 flex items-center justify-center text-[#dfbf98] flex-shrink-0">
              <FiMail className="w-4 h-4" />
            </span>
            <div className="text-left">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#dfbf98] mb-0.5">
                Contact Information
              </p>
              <a
                href="mailto:jeevasruthi20@gmail.com"
                className="text-xs text-[#c4b2a1] hover:text-[#dfbf98] transition-colors no-underline block"
              >
                +91 6381093080 · jeevasruthi20@gmail.com
              </a>
            </div>
          </div>

          {/* Education info */}
          <div className="flex items-center justify-center gap-4">
            <span className="w-10 h-10 rounded-full border border-[#dfbf98]/35 flex items-center justify-center text-[#dfbf98] flex-shrink-0">
              <FiBookOpen className="w-4 h-4" />
            </span>
            <div className="text-left">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#dfbf98] mb-0.5">
                Academic Profile
              </p>
              <p className="text-xs text-[#c4b2a1]">
                Kongu Engineering College · B.Tech IT (2023–2027)
              </p>
            </div>
          </div>

          {/* Social icon row */}
          <div className="flex items-center justify-center md:justify-end gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -2 }}
                className="w-9 h-9 rounded-full border border-[#dfbf98]/25 flex items-center justify-center text-[#e6d5c1] hover:border-[#dfbf98] hover:text-[#dfbf98] hover:bg-[#dfbf98]/10 transition-all no-underline cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
