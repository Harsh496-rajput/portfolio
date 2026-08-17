import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Github, ArrowUpRight, Sparkles } from 'lucide-react';
import { Project } from '../types';
import { usePortfolio } from '../context/PortfolioContext';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const { openProjectModal } = usePortfolio();
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt calculation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 280, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 280, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-colors duration-150 shadow-xl shadow-black/40 overflow-hidden flex flex-col group"
    >
      {/* Soft Hover Glow in Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Project Image Preview Container */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 text-[11px] font-mono text-emerald-300 backdrop-blur-md shadow-sm">
            {project.category}
          </span>
        </div>

        {/* View Details Click Overlay */}
        <button
          onClick={() => openProjectModal(project)}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white hover:border-emerald-400 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200"
          title="Open Architecture & Feature Breakdown"
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Project Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
        <div>
          {/* Title */}
          <h3 
            onClick={() => openProjectModal(project)}
            className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>{project.title}</span>
          </h3>

          {/* Description */}
          <p className="mt-2.5 text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Metric Highlights if available */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-800/80">
              {project.metrics.map((metric, i) => (
                <div key={i} className="text-center p-1.5 rounded-lg bg-slate-950/50 border border-slate-800/50">
                  <span className="text-[10px] text-slate-400 block font-mono">{metric.label}</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">{metric.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons (GitHub, Live Demo, Deep Dive) */}
        <div className="flex items-center gap-2.5 mt-6 pt-4 border-t border-slate-800/80">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-slate-200 hover:text-white text-xs font-medium border border-slate-700 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <button
            onClick={() => openProjectModal(project)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 text-xs font-medium border border-emerald-500/30 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
