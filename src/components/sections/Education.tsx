import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const timeline = [
  {
    period: '2023 – 2027',
    title: 'B.Tech Information Technology',
    institution: 'Kongu Engineering College, Perundurai',
    details: ['CGPA: 7.82', 'Member of CSI (2024–2026)', 'Active participant in technical events'],
    current: true,
  },
  {
    period: '2022 – 2023',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Veveaham Prime Academy, Dharapuram',
    details: ['Score: 69.5%', 'Stream: Science'],
    current: false,
  },
  {
    period: '2020 – 2021',
    title: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Bala Matric HSC, Vellakovil',
    details: ['Grade: SSLC'],
    current: false,
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="education"
      className="section-padding relative"
      style={{
        background: 'linear-gradient(180deg, #22140d 0%, #1a100b 100%)',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="eyebrow mb-4">( Academic Journey )</p>
          <h2 className="section-title">
            My <span className="italic gold-text font-normal">Education</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical hairline */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px origin-top"
            style={{
              background:
                'linear-gradient(180deg, rgba(223,191,152,0.55), rgba(156,75,39,0.35), rgba(223,191,152,0.15))',
            }}
          />

          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.25 + i * 0.15 }}
              className={`relative flex items-start gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } pl-14 md:pl-0`}
            >
              {/* Node */}
              <div
                className="absolute left-3 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full z-10 flex items-center justify-center"
                style={{
                  background: item.current ? '#dfbf98' : '#22140d',
                  border: '1.5px solid #dfbf98',
                  top: '1.5rem',
                  boxShadow: item.current ? '0 0 18px rgba(223,191,152,0.4)' : 'none',
                }}
              />

              {/* Card */}
              <div
                className={`flex-1 md:max-w-[calc(50%-2.25rem)] ${
                  i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                }`}
              >
                <div className="editorial-card p-7">
                  <span className="inline-block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#dfbf98] mb-3">
                    {item.period}
                    {item.current && ' · Current'}
                  </span>

                  <h3 className="font-editorial text-2xl font-medium text-[#f4ece3] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs tracking-[0.06em] text-[#c4b2a1] mb-4">
                    {item.institution}
                  </p>
                  <ul className="space-y-2 border-t border-[#dfbf98]/12 pt-4">
                    {item.details.map((d) => (
                      <li key={d} className="text-sm flex items-center gap-2.5 text-[#b8a697] font-light">
                        <span className="w-1 h-1 rounded-full bg-[#dfbf98] flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
