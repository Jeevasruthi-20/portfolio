import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiFileText, FiCpu } from 'react-icons/fi';

const achievements = [
  {
    icon: FiAward,
    rank: '3rd Prize',
    title: 'AI in Agriculture',
    event: 'Inception Day 2024',
    description:
      'Secured 3rd prize for presenting a research paper on the innovative application of AI in farming solutions — crop yield prediction and automated pest detection.',
    tags: ['AI', 'Agriculture', 'Research'],
  },
  {
    icon: FiFileText,
    rank: 'Technical Paper',
    title: 'Cybersecurity Threats & Mitigation',
    event: 'SIMATS',
    description:
      'Presented a technical paper on cybersecurity risks, challenges, and mitigation strategies in modern digital systems at SIMATS National Conference.',
    tags: ['Cybersecurity', 'Paper', 'National'],
  },
  {
    icon: FiCpu,
    rank: 'Technical Paper',
    title: 'VLSI Technology Advances',
    event: 'Hindusthan Institute of Technology',
    description:
      'Delivered a paper on VLSI Technology advancements at Hindusthan Institute of Technology, exploring next-generation chip design and integration challenges.',
    tags: ['VLSI', 'Hardware', 'Technology'],
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="achievements"
      className="section-padding relative"
      style={{
        background: 'linear-gradient(180deg, #22140d 0%, #1a100b 100%)',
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
          <p className="eyebrow mb-4">( Recognition )</p>
          <h2 className="section-title">
            My <span className="italic gold-text font-normal">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((ach, i) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -5 }}
                className="editorial-card p-8 flex flex-col gap-5 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-[#dfbf98] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 flex items-center justify-center border border-[#dfbf98]/30 bg-[#120b08] text-[#dfbf98]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase border border-[#dfbf98]/30 text-[#dfbf98]">
                    {ach.rank}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl font-medium text-[#f4ece3] mb-1">
                    {ach.title}
                  </h3>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#dfbf98] mb-3">
                    {ach.event}
                  </p>
                  <p className="text-sm leading-[1.75] text-[#b8a697] font-light">
                    {ach.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#dfbf98]/12">
                  {ach.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[10px] tracking-[0.12em] uppercase border border-[#dfbf98]/18 text-[#c4b2a1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
