import React from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  GraduationCap, 
  Award, 
  BookOpen, 
  Compass, 
  Lightbulb, 
  Layers, 
  Sparkles, 
  CheckCircle 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const About: React.FC = () => {
  const { profile } = usePortfolio();

  const statCards = [
    {
      id: 'stat-1',
      title: '3+ Projects',
      subtitle: 'Shipped & Maintained',
      icon: Code,
      accent: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/30',
      iconColor: 'text-emerald-400',
      detail: 'Full-stack web apps, AI tools & cloud microservices'
    },
    {
      id: 'stat-2',
      title: 'BTech CSE',
      subtitle: 'Computer Science Undergrad',
      icon: GraduationCap,
      accent: 'from-violet-500/20 to-purple-500/10',
      borderColor: 'border-violet-500/30',
      iconColor: 'text-violet-400',
      detail: 'Strong foundation in DSA, OS, DBMS & Computer Networks'
    },
    {
      id: 'stat-3',
      title: 'AWS Certified',
      subtitle: 'Cloud Practitioner',
      icon: Award,
      accent: 'from-amber-500/20 to-yellow-500/10',
      borderColor: 'border-amber-500/30',
      iconColor: 'text-amber-400',
      detail: 'EC2, S3, IAM, Lambda & Cloud Architecture Fundamentals'
    },
    {
      id: 'stat-4',
      title: 'Always Learning',
      subtitle: 'Curious & Adaptive',
      icon: BookOpen,
      accent: 'from-emerald-600/20 to-green-500/10',
      borderColor: 'border-emerald-600/30',
      iconColor: 'text-emerald-400',
      detail: 'Staying current with TypeScript, LLMs & Distributed Systems'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Engineering With Purpose & Curiosity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl"
          >
            A closer look into my background, development philosophy, and what drives my engineering journey.
          </motion.p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Professional Introduction */}
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm relative overflow-hidden">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Introduction</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Building scalable web systems with clean code
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {profile.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>BTech CSE (2024–2028) • {profile.university}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Full-Stack Web & Cloud Developer</span>
                </div>
              </div>
            </div>

            {/* Career Objective & Development Philosophy */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Career Objective */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Career Objective</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {profile.careerObjective}
                </p>
              </div>

              {/* Development Philosophy */}
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Philosophy</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {profile.philosophy}
                </p>
              </div>
            </div>

            {/* What I Enjoy Building */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block mb-1 uppercase tracking-wider">
                What I enjoy building:
              </span>
              <p className="text-slate-200 text-sm font-medium">
                {profile.enjoyBuilding}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Animated Stat Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {statCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.25 }}
                  whileHover={{ y: -3, transition: { duration: 0.15 } }}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${card.accent} bg-slate-900/80 border ${card.borderColor} backdrop-blur-md shadow-lg shadow-black/20 relative group`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight block">
                        {card.title}
                      </span>
                      <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase mt-0.5 block">
                        {card.subtitle}
                      </span>
                    </div>
                    <div className={`p-3 rounded-xl bg-slate-950/70 border border-slate-800 ${card.iconColor} group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                    {card.detail}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
