import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Globe, 
  Cloud, 
  Terminal, 
  Cpu, 
  Layers, 
  Sparkles, 
  GitBranch, 
  Server, 
  Database, 
  Layout, 
  Palette, 
  FileCode2, 
  Box, 
  Send, 
  Coffee 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Skill } from '../types';

// Map icon strings to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Coffee,
  FileCode2,
  Code: Code2,
  Binary: Code2,
  Cpu,
  Atom: Layers,
  Layout,
  Palette,
  Server,
  Layers,
  Database,
  Cloud,
  GitBranch,
  Github: GitBranch,
  Terminal,
  TerminalSquare: Terminal,
  Box,
  Send,
};

type CategoryTab = 'All' | 'Programming' | 'Web Development' | 'Cloud & Tools';

export const Skills: React.FC = () => {
  const { skills } = usePortfolio();
  const [activeTab, setActiveTab] = useState<CategoryTab>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories: { id: CategoryTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'All', label: 'All Technologies', icon: Sparkles },
    { id: 'Programming', label: 'Programming', icon: Code2 },
    { id: 'Web Development', label: 'Web Development', icon: Globe },
    { id: 'Cloud & Tools', label: 'Cloud & Tools', icon: Cloud },
  ];

  const filteredSkills = activeTab === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Skills & Technology Stack
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl"
          >
            Hands-on expertise across modern programming languages, client-side frameworks, cloud architectures, and developer tooling.
          </motion.p>

          {/* Interactive Category Filter Pills */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-8 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-sm"
          >
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none ${
                    isSelected
                      ? 'text-emerald-300 shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute inset-0 bg-slate-800 border border-emerald-500/30 rounded-xl shadow-inner"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = iconMap[skill.iconName] || Code2;
              const isHovered = hoveredSkill === skill.name;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2, delay: index * 0.02 }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  whileHover={{ y: -3, transition: { duration: 0.15 } }}
                  className={`p-4 sm:p-5 rounded-2xl bg-slate-900/70 border transition-all duration-150 backdrop-blur-sm relative group overflow-hidden ${
                    isHovered
                      ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/10 bg-slate-900/90'
                      : 'border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  {/* Subtle hover backlight glow */}
                  <div 
                    className="absolute -right-10 -bottom-10 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundColor: skill.color }}
                  />

                  <div className="flex items-start justify-between mb-3">
                    {/* Skill Icon Container */}
                    <div 
                      className="w-10 h-10 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ color: skill.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Level Badge */}
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/60">
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base tracking-tight group-hover:text-emerald-300 transition-colors">
                    {skill.name}
                  </h3>

                  <span className="text-[11px] text-emerald-400/80 font-mono block mt-0.5">
                    {skill.category}
                  </span>

                  {skill.description && (
                    <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
