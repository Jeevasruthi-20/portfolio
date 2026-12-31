import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiPython, SiLeaflet } from 'react-icons/si';
import { MdSecurity } from 'react-icons/md';
import { FaChartBar } from 'react-icons/fa';

const techIcons: Record<string, React.ElementType> = {
  React: SiReact,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  Python: SiPython,
  'Power BI': FaChartBar,
  Leaflet: SiLeaflet,
  JWT: MdSecurity,
};

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  features: string[];
  tech: string[];
  github: string;
  liveUrl: string;
  emoji: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'BrainBloom',
    subtitle: 'Cognitive Home Trainer for Kids',
    description:
      'A gamified learning platform for children featuring interactive dashboards, time tracking, and reward systems to encourage balanced learning and screen-time management.',
    fullDescription:
      'BrainBloom is a comprehensive cognitive enhancement web application designed for children. It bridges the gap between educational gaming and screen-time management. The platform provides a gamified environment where kids can complete cognitive training modules, earn rewards, and track their daily progress through an intuitive portal. Parents can also view detailed dashboards to monitor balance and learning habits.',
    features: [
      'Gamified cognitive training exercises',
      'Balanced learning and screen-time tracker',
      'Parental control and performance dashboard',
      'Kids reward and points store system',
      'Interactive user profile customization',
    ],
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Jeevasruthi-20/cognitive-learner',
    liveUrl: 'https://github.com/Jeevasruthi-20/cognitive-learner',
    emoji: '🧠',
  },
  {
    id: 2,
    title: 'Doc-App',
    subtitle: 'Doctor Appointment System',
    description:
      'A secure doctor appointment booking system with OTP verification, user authentication, appointment scheduling, and real-time availability management.',
    fullDescription:
      'Doc-App is a secure, full-stack doctor appointment reservation platform that solves the issue of scheduling and access in healthcare. It implements robust secure login and registration with automated OTP authentication to verify patient identities. Users can search for healthcare providers by specialty, book real-time appointments, and receive status notifications instantly.',
    features: [
      'Secure user authentication & signup',
      'SMS/Email OTP verification flow',
      'Real-time doctor schedule booking',
      'Doctor search and filtering by specialty',
      'Patient medical history and booking dashboard',
    ],
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Jeevasruthi-20/newdocapp',
    liveUrl: 'https://newdocapp.vercel.app/',
    emoji: '🏥',
  },
  {
    id: 3,
    title: 'Customer Satisfaction Analysis',
    subtitle: 'Retail Analytics Dashboard',
    description:
      'Analyzed retail customer satisfaction trends using Python and SQL, designed relational DB tables with CRUD queries in MySQL, and built interactive Power BI dashboards.',
    fullDescription:
      'This data analysis project investigates customer satisfaction trends across retail networks using Python and database management systems. We designed highly optimized relational schema tables with full CRUD queries in MySQL to manage large customer review datasets. The structured data is then visualised through an interactive Power BI dashboard highlighting key KPIs like NPS, retention rate, and segment satisfaction.',
    features: [
      'Python dataset cleaning & preparation',
      'MySQL schema design with CRUD queries',
      'Power BI interactive visual dashboard',
      'NPS (Net Promoter Score) analysis',
      'Customer retention trend tracking',
    ],
    tech: ['Python', 'Power BI', 'MongoDB'],
    github: 'https://github.com/Jeevasruthi-20/customer_satisfication',
    liveUrl: 'https://github.com/Jeevasruthi-20/customer_satisfication',
    emoji: '📊',
  },
  {
    id: 4,
    title: 'Vibe2Go',
    subtitle: 'Plan the Day the Way You Feel',
    description:
      'A mood-based web application delivering personalized indoor/outdoor activity and meal recommendations using Leaflet maps, JWT authentication, and multiple API integrations.',
    fullDescription:
      'Vibe2Go is an interactive mood-based activity planner. By selecting current feelings, users receive personalized activity recommendations matching their emotional vibe. The application integrates Leaflet Maps to pinpoint recommended physical location coordinates, implements secure JWT session authentication, and aggregates weather, food, and event data using REST API integrations.',
    features: [
      'Mood-based recommendation engine',
      'Leaflet Maps integration for location pinning',
      'JWT secure session authentication',
      'Aggregated REST API data fetching',
      'Responsive daily activity planner dashboard',
    ],
    tech: ['React', 'Node.js', 'Leaflet', 'JWT'],
    github: 'https://github.com/KousikaaShree/Vibe2Go-Project',
    liveUrl: 'https://vibe2-go-project.vercel.app/',
    emoji: '🌈',
  },
];

interface CardProps {
  project: Project;
  index: number;
  onCardClick: () => void;
}

function ProjectCard({ project, index, onCardClick }: CardProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleIconClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    if (url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      onClick={onCardClick}
      className="editorial-card p-8 flex flex-col gap-5 relative overflow-hidden cursor-pointer group"
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#dfbf98] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-editorial text-2xl italic text-[#dfbf98]/70">
            0{index + 1}
          </span>
          <div className="w-11 h-11 flex items-center justify-center text-xl border border-[#dfbf98]/25 bg-[#120b08]">
            {project.emoji}
          </div>
        </div>

        <div className="flex gap-2">
          {project.github !== '#' && (
            <button
              type="button"
              onClick={(e) => handleIconClick(e, project.github)}
              className="w-9 h-9 flex items-center justify-center border border-[#dfbf98]/22 text-[#c4b2a1] hover:text-[#dfbf98] hover:border-[#dfbf98] transition-colors cursor-pointer bg-[#120b08]/80"
              aria-label={`${project.title} GitHub`}
            >
              <FiGithub className="w-4 h-4" />
            </button>
          )}
          {project.liveUrl !== '#' && (
            <button
              type="button"
              onClick={(e) => handleIconClick(e, project.liveUrl)}
              className="w-9 h-9 flex items-center justify-center border border-[#dfbf98]/22 text-[#c4b2a1] hover:text-[#dfbf98] hover:border-[#dfbf98] transition-colors cursor-pointer bg-[#120b08]/80"
              aria-label={`${project.title} Live Demo`}
            >
              <FiExternalLink className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div>
        <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#dfbf98] mb-2">
          {project.subtitle}
        </p>
        <h3 className="font-editorial text-3xl font-medium text-[#f4ece3] mb-3 group-hover:text-[#dfbf98] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm leading-[1.75] text-[#b8a697] font-light">
          {project.description}
        </p>
      </div>

      {/* Tech tags & View Details prompt */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-5 border-t border-[#dfbf98]/12">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => {
            const Icon = techIcons[t];
            return (
              <span
                key={t}
                className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] tracking-wide border border-[#dfbf98]/18 text-[#c4b2a1] bg-[#120b08]/50"
              >
                {Icon && <Icon className="w-3 h-3 text-[#dfbf98]" />}
                {t}
              </span>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.18em] uppercase text-[#dfbf98] group-hover:translate-x-1 transition-transform">
          Details
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0b0604]/80 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ type: 'spring', duration: 0.45 }}
        className="relative max-w-2xl w-full bg-[#1a100b] border border-[#dfbf98]/30 overflow-hidden shadow-2xl z-10 flex flex-col max-h-[86vh]"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 border border-[#dfbf98]/25 hover:border-[#dfbf98] flex items-center justify-center text-[#c4b2a1] hover:text-[#dfbf98] bg-[#120b08] transition-all cursor-pointer z-30"
          aria-label="Close modal"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-8 flex flex-col gap-6">
          <div className="flex items-center gap-4 pr-12">
            <div className="w-14 h-14 flex items-center justify-center text-3xl border border-[#dfbf98]/30 bg-[#120b08]">
              {project.emoji}
            </div>
            <div>
              <p className="eyebrow mb-1">{project.subtitle}</p>
              <h3 className="font-editorial text-3xl md:text-4xl font-medium text-[#f4ece3]">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="h-px bg-[#dfbf98]/15" />

          <div className="flex flex-col gap-2">
            <h4 className="eyebrow">Overview</h4>
            <p className="text-[#c4b2a1] leading-[1.8] text-sm font-light">
              {project.fullDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="eyebrow">Key Features</h4>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[#d9c7b5] text-sm font-light">
                  <FiCheck className="w-4 h-4 text-[#dfbf98] flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-[#dfbf98]/15">
            <h4 className="eyebrow">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => {
                const Icon = techIcons[t];
                return (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#dfbf98]/25 text-[#f4ece3] bg-[#120b08]"
                  >
                    {Icon && <Icon className="w-3.5 h-3.5 text-[#dfbf98]" />}
                    {t}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-[#120b08] border-t border-[#dfbf98]/15 flex flex-wrap gap-3 items-center justify-end">
          {project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-outline no-underline !py-2.5 !px-5"
            >
              <FiGithub className="w-3.5 h-3.5" />
              Source Code
            </a>
          )}
          {project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary no-underline !py-2.5 !px-5"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="section-padding relative"
      style={{
        background: 'linear-gradient(180deg, #22140d 0%, #1a100b 100%)',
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
          <p className="eyebrow mb-4">( Selected Work )</p>
          <h2 className="section-title">
            Featured <span className="italic gold-text font-normal">Projects</span>
          </h2>
          <p className="text-sm md:text-base mt-4 max-w-xl mx-auto text-[#a89585] font-light">
            Real-world applications and analytics dashboards — click any project to explore full details
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onCardClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/Jeevasruthi-20"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-outline no-underline"
          >
            <FiGithub className="w-4 h-4" />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
