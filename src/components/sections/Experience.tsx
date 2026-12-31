import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiExternalLink, FiCheckCircle, FiAward } from 'react-icons/fi';

const internships = [
  {
    role: 'Data Science & Analytics Intern',
    company: 'Wheeltrix',
    period: '25 June 2026 – 25 August 2026',
    badge: 'MSME Recognized',
    summary:
      'Completed an intensive Data Science & Analytics internship and program, applying Python and SQL to clean, analyze, and visualize real-world datasets.',
    highlights: [
      'Cleaned, preprocessed, and structured raw real-world datasets using Python',
      'Performed exploratory analysis and querying with SQL to uncover actionable trends',
      'Built clear data visualizations to communicate findings effectively',
      'Awarded Certificate of Completion recognized under the Ministry of MSME, Govt. of India',
    ],
    skills: ['Python', 'SQL', 'Data Cleaning', 'Data Analysis', 'Data Visualization'],
    certificateUrl: '/wheeltrix-certificate.pdf',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="experience"
      className="section-padding relative"
      style={{
        background: '#120b08',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="eyebrow mb-4">( Hands-On Experience )</p>
          <h2 className="section-title">
            My <span className="italic gold-text font-normal">Internship</span>
          </h2>
          <p className="text-sm md:text-base mt-4 max-w-xl mx-auto text-[#a89585] font-light">
            Applying data science and analytics skills to real-world problems
          </p>
        </motion.div>

        <div className="space-y-8">
          {internships.map((item, i) => (
            <motion.div
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.12 }}
              className="editorial-card p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-[#dfbf98]/50" />

              <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center border border-[#dfbf98]/30 bg-[#120b08] text-[#dfbf98] flex-shrink-0">
                      <FiBriefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#f4ece3]">
                          {item.role}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] tracking-[0.12em] uppercase border border-[#dfbf98]/35 text-[#dfbf98] bg-[#dfbf98]/8">
                          <FiAward className="w-3 h-3" />
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[#dfbf98]">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase border border-[#dfbf98]/22 text-[#c4b2a1] bg-[#120b08]/70 self-start md:self-auto whitespace-nowrap">
                    <FiCalendar className="w-3.5 h-3.5 text-[#dfbf98]" />
                    {item.period}
                  </div>
                </div>

                <p className="text-sm md:text-[15px] leading-[1.8] text-[#c4b2a1] font-light">
                  {item.summary}
                </p>

                <ul className="grid sm:grid-cols-2 gap-3">
                  {item.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#d9c7b5] font-light"
                    >
                      <FiCheckCircle className="w-4 h-4 text-[#dfbf98] flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#dfbf98]/12">
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-[11px] tracking-wide border border-[#dfbf98]/20 text-[#c4b2a1] bg-[#120b08]/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary no-underline whitespace-nowrap !py-2.5 !px-5"
                  >
                    <FiExternalLink className="w-3.5 h-3.5" />
                    View Certificate
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
