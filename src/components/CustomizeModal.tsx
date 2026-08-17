import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Sparkles, 
  RotateCcw, 
  Save, 
  Palette 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const CustomizeModal: React.FC = () => {
  const { 
    isCustomizeModalOpen, 
    closeCustomizeModal, 
    profile, 
    updateProfile, 
    resetProfile,
    accentColor,
    setAccentColor 
  } = usePortfolio();

  const [form, setForm] = useState({
    name: profile.name,
    title: profile.title,
    university: profile.university,
    email: profile.email,
    location: profile.location,
    avatarUrl: profile.avatarUrl,
    github: profile.github,
    linkedin: profile.linkedin,
    statusBadge: profile.statusBadge,
  });

  if (!isCustomizeModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    closeCustomizeModal();
  };

  const handleReset = () => {
    resetProfile();
    setForm({
      name: 'Harsh Raj',
      title: 'BTech CSE Student | Software Developer | Cloud & AI Enthusiast',
      university: 'ITS Engineering College',
      email: 'mr.rajput5957@gmail.com',
      location: 'Greater Noida',
      avatarUrl: 'https://i.postimg.cc/4xRT7c5Z/Whats-App-Image-2026-08-17-at-9-20-12-AM.jpg',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      statusBadge: 'Open for SDE Internships & Full-Time Roles',
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCustomizeModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/80 z-10 p-6 sm:p-8 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Portfolio Info Customizer
                </h3>
                <p className="text-xs text-slate-400">
                  Quickly update details to preview changes across all sections live.
                </p>
              </div>
            </div>

            <button
              onClick={closeCustomizeModal}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4 mt-6">
            {/* Color Accent Picker */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-2 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-emerald-400" />
                <span>Primary Accent Theme</span>
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'emerald', label: 'Obsidian Emerald', color: '#10b981' },
                  { id: 'amber', label: 'Amber Gold', color: '#f59e0b' },
                  { id: 'violet', label: 'Electric Violet', color: '#a855f7' },
                  { id: 'rose', label: 'Crimson Rose', color: '#f43f5e' },
                ].map((accent) => (
                  <button
                    key={accent.id}
                    type="button"
                    onClick={() => setAccentColor(accent.id as any)}
                    className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-mono flex items-center justify-center gap-1.5 transition-all ${
                      accentColor === accent.id
                        ? 'border-emerald-400 bg-slate-800 text-white font-semibold'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accent.color }} />
                    <span className="truncate">{accent.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Name & Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  University / College
                </label>
                <input
                  type="text"
                  value={form.university}
                  onChange={(e) => setForm({ ...form, university: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {/* Headline Subtitle */}
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                Headline Role / Subtitle
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            {/* Email & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Email Address
                </label>
                <input
                  type="text"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Location / City
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {/* Avatar URL & Status Badge */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Profile Photo URL (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={form.avatarUrl}
                  onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  Live Status Tag
                </label>
                <input
                  type="text"
                  value={form.statusBadge}
                  onChange={(e) => setForm({ ...form, statusBadge: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="text"
                  value={form.github}
                  onChange={(e) => setForm({ ...form, github: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="text"
                  value={form.linkedin}
                  onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-5 border-t border-slate-800">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Default</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeCustomizeModal}
                  className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-medium transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors shadow-md"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Apply Changes</span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
