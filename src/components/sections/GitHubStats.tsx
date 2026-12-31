import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

export default function GitHubStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const username = 'Jeevasruthi-20';

  const statsUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&title_color=dfbf98&icon_color=dfbf98&text_color=c4b2a1&bg_color=00000000&border_color=3b281c&hide_border=false`;
  const langsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&title_color=dfbf98&text_color=c4b2a1&bg_color=00000000&border_color=3b281c&hide_border=false`;
  const streakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=transparent&ring=dfbf98&fire=9c4b27&currStreakLabel=dfbf98&sideLabels=c4b2a1&dates=8f7d6e&currStreakNum=f4ece3&sideNums=f4ece3&border=3b281c&background=00000000`;

  return (
    <section
      id="github"
      className="section-padding relative"
      style={{
        background: '#120b08',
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
          <p className="eyebrow mb-4">( Open Source Activity )</p>
          <h2 className="section-title">
            GitHub <span className="italic gold-text font-normal">Statistics</span>
          </h2>
          <p className="text-sm mt-4 text-[#a89585] tracking-wider">
            @{username} on GitHub
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="editorial-card p-6 flex flex-col justify-center items-center"
          >
            <p className="eyebrow mb-4 self-start">Overall Statistics</p>
            <div className="w-full">
              <img
                src={statsUrl}
                alt="GitHub Stats"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="editorial-card p-6 flex flex-col justify-center items-center"
          >
            <p className="eyebrow mb-4 self-start">Top Languages</p>
            <div className="w-full">
              <img
                src={langsUrl}
                alt="Top Languages"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="editorial-card p-6 flex flex-col justify-center items-center"
        >
          <p className="eyebrow mb-4 self-start">Contribution Streak</p>
          <div className="w-full max-w-2xl">
            <img
              src={streakUrl}
              alt="GitHub Streak"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45 }}
          className="text-center mt-12"
        >
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-primary no-underline"
          >
            View GitHub Profile
            <FiArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
