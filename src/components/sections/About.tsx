import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const interestAreas = [
  'Data Analytics',
  'Data Science',
  'SQL & DBMS',
  'Power BI',
  'Tableau',
  'MS Excel',
  'Web Development',
];

const quickFacts = [
  ['Degree', 'B.Tech IT (2023–2027)'],
  ['College', 'Kongu Engineering College'],
  ['CGPA', '7.82'],
  ['Internship', 'Wheeltrix · Data Science'],
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="py-20 md:py-24 relative"
      style={{
        background: 'linear-gradient(180deg, #22140d 0%, #1c100a 100%)',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left: Compact profile details */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">( About Me )</p>
            <h2 className="font-editorial text-4xl md:text-5xl font-medium text-[#f4ece3] leading-tight mb-6">
              Who <span className="italic gold-text font-normal">I Am</span>
            </h2>

            <dl className="divide-y divide-[#dfbf98]/12 border-y border-[#dfbf98]/18">
              {quickFacts.map(([label, value]) => (
                <div key={label} className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[10px] tracking-[0.2em] uppercase text-[#a89585]">
                    {label}
                  </dt>
                  <dd className="text-sm text-[#f4ece3] text-right font-light">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Concise bio + focus tags */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-5 lg:pt-8">
            <p className="font-editorial text-2xl md:text-[1.65rem] leading-[1.45] text-[#f4ece3] font-normal">
              Final-year B.Tech IT student focused on{' '}
              <span className="text-[#dfbf98]">Data Analytics</span>, Data Science,
              and Software Development — skilled in Python, SQL, MongoDB, Pandas,
              Power BI, and Excel.
            </p>

            <p className="text-sm md:text-[15px] leading-[1.8] text-[#c4b2a1] font-light">
              Completed a Data Science &amp; Analytics internship at Wheeltrix and
              built academic and personal projects in analytics and web development.
              Seeking an entry-level role to contribute, learn, and grow.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {interestAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 text-[10px] tracking-[0.12em] uppercase border border-[#dfbf98]/22 text-[#d9c7b5] bg-[#160d08]/60"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
