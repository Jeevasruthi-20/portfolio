import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiPython, SiReact, SiNodedotjs,
  SiMongodb, SiMysql, SiGit, SiGithub,
  SiFigma, SiExpress,
  SiHtml5, SiCss, SiPostman, SiPandas, SiNumpy, SiC,
} from 'react-icons/si';
import { FaJava, FaChartBar, FaChartPie, FaFileExcel } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';

type Skill = {
  name: string;
  icon: React.ElementType;
  level: number;
};

type Category = {
  title: string;
  skills: Skill[];
};

const categories: Category[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', icon: SiPython, level: 85 },
      { name: 'Java', icon: FaJava, level: 50 },
      { name: 'C', icon: SiC, level: 50 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, level: 85 },
      { name: 'HTML5', icon: SiHtml5, level: 90 },
      { name: 'CSS3', icon: SiCss, level: 85 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 70 },
      { name: 'Express.js', icon: SiExpress, level: 60 },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 80 },
      { name: 'MySQL', icon: SiMysql, level: 82 },
    ],
  },
  {
    title: 'Analytics',
    skills: [
      { name: 'Power BI', icon: FaChartBar, level: 78 },
      { name: 'SQL', icon: SiMysql, level: 82 },
      { name: 'Pandas', icon: SiPandas, level: 80 },
      { name: 'NumPy', icon: SiNumpy, level: 78 },
      { name: 'Tableau', icon: FaChartPie, level: 72 },
      { name: 'MS Excel', icon: FaFileExcel, level: 80 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, level: 82 },
      { name: 'GitHub', icon: SiGithub, level: 85 },
      { name: 'VS Code', icon: VscCode, level: 90 },
      { name: 'Postman', icon: SiPostman, level: 75 },
      { name: 'Figma', icon: SiFigma, level: 70 },
    ],
  },
];

function SkillCard({ skill, delay }: { skill: Skill; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const Icon = skill.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -3 }}
      className="editorial-card p-4 flex flex-col gap-3.5"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 flex items-center justify-center border border-[#dfbf98]/25 bg-[#120b08] text-[#dfbf98] flex-shrink-0">
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate text-[#f4ece3]">
            {skill.name}
          </p>
          <p className="text-[11px] tracking-wider text-[#9e8c7d]">
            {skill.level}%
          </p>
        </div>
      </div>

      <div className="h-[2px] w-full bg-[#dfbf98]/12 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.05, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full"
          style={{ background: 'linear-gradient(90deg, #9c4b27, #dfbf98)' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="skills"
      className="section-padding relative"
      style={{
        background: '#120b08',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="eyebrow mb-4">( Technical Expertise )</p>
          <h2 className="section-title">
            Skills &amp; <span className="italic gold-text font-normal">Technologies</span>
          </h2>
          <p className="text-sm md:text-base mt-4 max-w-xl mx-auto text-[#a89585] font-light">
            A curated toolkit for full stack web development, databases, and data analytics
          </p>
        </motion.div>

        {/* Categories */}
        <div className="space-y-12">
          {categories.map((cat, ci) => (
            <div key={cat.title}>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: ci * 0.08 }}
                className="flex items-center gap-4 mb-5"
              >
                <span className="font-editorial text-xl text-[#dfbf98] italic">
                  0{ci + 1}
                </span>
                <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#f4ece3]">
                  {cat.title}
                </h3>
                <div className="flex-1 h-px bg-[#dfbf98]/15" />
              </motion.div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {cat.skills.map((skill, si) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    delay={ci * 0.04 + si * 0.05}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
