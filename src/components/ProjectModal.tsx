import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Layers, 
  CheckCircle2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ProjectModal: React.FC = () => {
  const { activeProjectModal, closeProjectModal, showToast } = usePortfolio();

  if (!activeProjectModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/80 z-10 flex flex-col my-auto"
        >
          {/* Header Banner */}
          <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-slate-950 shrink-0">
            <img
              src={activeProjectModal.image}
              alt={activeProjectModal.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

            {/* Close Button */}
            <button
              onClick={closeProjectModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Close project modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Floating Title & Category */}
            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {activeProjectModal.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                {activeProjectModal.title}
              </h2>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-8 flex-1">
            {/* Tagline & Extended Summary */}
            <div>
              <h3 className="text-base font-semibold text-emerald-400 font-mono">
                {activeProjectModal.tagline}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-2">
                {activeProjectModal.longDescription}
              </p>
            </div>

            {/* Metrics Showcase */}
            {activeProjectModal.metrics && (
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                {activeProjectModal.metrics.map((metric, i) => (
                  <div key={i} className="text-center">
                    <span className="text-xs text-slate-400 font-mono block">{metric.label}</span>
                    <span className="text-lg sm:text-xl font-bold text-emerald-300 font-mono mt-0.5 block">{metric.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Key Features & Architecture Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Features */}
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Key Features Implemented</span>
                </div>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  {activeProjectModal.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-mono text-xs mt-0.5">•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture & Engineering Decisions */}
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider mb-3">
                  <Layers className="w-4 h-4" />
                  <span>Architectural Highlights</span>
                </div>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                  {(activeProjectModal.architecture || [
                    'Component-driven modular frontend structure',
                    'Asynchronous error-handling pipelines with status codes',
                    'Security-hardened input sanitization and token policies',
                    'Responsive mobile-first layout optimizations'
                  ]).map((arch, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-mono text-xs mt-0.5">•</span>
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack List */}
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">Technologies Used</span>
              <div className="flex flex-wrap gap-2">
                {activeProjectModal.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-800">
              <div className="text-xs font-mono text-slate-500">
                Project ID: {activeProjectModal.id}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={activeProjectModal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                <button
                  onClick={() => {
                    showToast('Opening live project preview instance...', 'info');
                  }}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold shadow-md transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live App</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
