import React from 'react';
import { motion } from 'motion/react';
import { Download, FileText, Sparkles, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ResumeSection: React.FC = () => {
  const { openResumeModal, handleDownloadResume } = usePortfolio();

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-gradient-to-r from-slate-900 via-[#0a1512] to-slate-900 border border-slate-800 p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden shadow-2xl shadow-black/50"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>OPPORTUNITIES & COLLABORATION</span>
          </div>

          {/* Core Headings */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interested in working together?
          </h2>
          <p className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 mt-2">
            Let's build something great.
          </p>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            I am currently open to Software Engineer internships, full-time undergraduate graduate roles, and innovative technical projects.
          </p>

          {/* Buttons: Download Resume & View Resume */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={handleDownloadResume}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>

            <button
              onClick={openResumeModal}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>View Resume in Browser</span>
            </button>
          </div>

          {/* Candidate Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mt-10 pt-8 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full-Stack & Cloud Stack</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Strong DSA Foundation</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Quick Learner & Team Player</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
