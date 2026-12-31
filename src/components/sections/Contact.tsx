import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiSend, FiUser, FiMail, FiMessageSquare, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    try {
      await emailjs.send(
        (import.meta.env.VITE_EMAILJS_SERVICE_ID as string) ?? 'YOUR_SERVICE_ID',
        (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string) ?? 'YOUR_TEMPLATE_ID',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_name: 'Jeevasruthi',
        },
        (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string) ?? 'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 5000);
  };

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: 'jeevasruthi20@gmail.com', href: 'mailto:jeevasruthi20@gmail.com' },
    { icon: FiGithub, label: 'GitHub', value: 'Jeevasruthi-20', href: 'https://github.com/Jeevasruthi-20' },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/jeevasruthi', href: 'https://linkedin.com/in/jeevasruthi' },
    { icon: SiLeetcode, label: 'LeetCode', value: 'mauBiCV7o7', href: 'https://leetcode.com/u/mauBiCV7o7/' },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative"
      style={{
        background: 'linear-gradient(180deg, #22140d 0%, #160d09 100%)',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="eyebrow mb-4">( Get in Touch )</p>
          <h2 className="section-title">
            Let&apos;s <span className="italic gold-text font-normal">Connect</span>
          </h2>
          <p className="text-sm md:text-base mt-4 max-w-xl mx-auto text-[#a89585] font-light">
            Have an opportunity, collaboration, or project idea? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col justify-center gap-5"
          >
            <div className="mb-2">
              <h3 className="font-editorial text-3xl text-[#f4ece3] mb-3">
                Open to Opportunities
              </h3>
              <p className="text-sm leading-[1.8] text-[#b8a697] font-light">
                Whether it&apos;s a full-time role, internship, freelance project, or a
                collaborative idea — feel free to reach out.
              </p>
            </div>

            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card flex items-center gap-4 p-4 no-underline group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-[#dfbf98]/28 bg-[#120b08] text-[#dfbf98] flex-shrink-0 group-hover:bg-[#dfbf98] group-hover:text-[#120b08] transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#a89585]">
                    {label}
                  </p>
                  <p className="text-sm text-[#f4ece3] truncate">{value}</p>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-3 p-4 border border-[#dfbf98]/25 bg-[#dfbf98]/6">
              <span className="w-2 h-2 rounded-full bg-[#dfbf98] animate-pulse" />
              <p className="text-xs tracking-[0.12em] uppercase text-[#dfbf98]">
                Available for new opportunities
              </p>
            </div>
          </motion.div>

          {/* Right column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="editorial-card p-8 md:p-10 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 text-[#dfbf98]">
                  <FiUser className="w-3.5 h-3.5" />
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Priya Sharma"
                  required
                  className="px-4 py-3 text-sm outline-none w-full text-[#f4ece3] placeholder-[#7f6d5e] border border-[#dfbf98]/20 bg-[#120b08] focus:border-[#dfbf98] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 text-[#dfbf98]">
                  <FiMail className="w-3.5 h-3.5" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="px-4 py-3 text-sm outline-none w-full text-[#f4ece3] placeholder-[#7f6d5e] border border-[#dfbf98]/20 bg-[#120b08] focus:border-[#dfbf98] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 text-[#dfbf98]">
                  <FiMessageSquare className="w-3.5 h-3.5" />
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  required
                  className="px-4 py-3 text-sm outline-none w-full resize-none text-[#f4ece3] placeholder-[#7f6d5e] border border-[#dfbf98]/20 bg-[#120b08] focus:border-[#dfbf98] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-editorial-primary w-full py-4 disabled:opacity-70"
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : status === 'error' ? (
                  'Failed — Try Again'
                ) : (
                  <>
                    <FiSend className="w-3.5 h-3.5" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-[11px] text-center tracking-wide text-[#8f7d6e]">
                I typically respond within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
