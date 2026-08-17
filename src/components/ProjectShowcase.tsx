import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Github, 
  Bell, 
  Clock, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ProjectShowcase: React.FC = () => {
  const { projects, openProjectModal } = usePortfolio();
  // We showcase the Student Timetable & Notification
  const featured = projects[0]; 
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [alertSent, setAlertSent] = useState(false);

  const mockSchedule = [
    { time: '09:00 - 10:30 AM', subject: 'CS301: Distributed Operating Systems', room: 'Hall B-204', faculty: 'Dr. A. Verma', status: 'On Schedule' },
    { time: '11:00 - 12:30 PM', subject: 'CS304: Database Internals & SQL', room: 'Lab 4', faculty: 'Prof. R. Mehta', status: 'On Schedule' },
    { time: '02:00 - 03:30 PM', subject: 'CS308: Cloud Computing & AWS', room: 'Hall C-101', faculty: 'Dr. S. Sharma', status: alertSent ? 'Room Changed to Hall A-102' : 'On Schedule' },
  ];

  const handleTestAlert = () => {
    setAlertSent(true);
    setTimeout(() => {
      setAlertSent(false);
    }, 5000);
  };

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Spotlight Showcase Container */}
        <div className="relative rounded-3xl p-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 shadow-2xl shadow-emerald-950/40">
          <div className="rounded-[22px] bg-[#090b10] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Information & Actions */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>PROJECT SHOWCASE SPOTLIGHT</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {featured.title}
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {featured.longDescription}
                </p>

                {/* Floating Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-emerald-300 shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Key Bullet Highlights */}
                <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-300">
                  {featured.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-4">
                  <button
                    onClick={() => openProjectModal(featured)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-500/25 transition-colors"
                  >
                    <span>Explore Full Architecture</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Live Interactive Sandbox Simulator */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl p-5 relative">
                  {/* Mock Window Controls Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      <span className="text-[11px] font-mono text-slate-400 ml-2">campus-timetable-preview.app</span>
                    </div>

                    <button
                      onClick={handleTestAlert}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono flex items-center gap-1.5 transition-colors ${
                        alertSent 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                      title="Simulate broadcasting a class notification"
                    >
                      <Bell className="w-3 h-3 text-emerald-400" />
                      <span>{alertSent ? 'Broadcast Sent!' : 'Simulate Alert'}</span>
                    </button>
                  </div>

                  {/* Day Picker */}
                  <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors whitespace-nowrap ${
                          selectedDay === day
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>

                  {/* Notification Banner if active */}
                  {alertSent && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 text-xs text-amber-200"
                    >
                      <Bell className="w-4 h-4 text-amber-400 shrink-0 animate-bounce" />
                      <span><strong>Notice:</strong> CS308 room reassigned to Hall A-102 due to projector maintenance.</span>
                    </motion.div>
                  )}

                  {/* Timetable List Cards */}
                  <div className="space-y-2.5">
                    {mockSchedule.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between gap-2 hover:border-slate-700 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <Clock className="w-3 h-3 text-emerald-400" />
                            <span>{item.time}</span>
                            <span className="text-slate-600">•</span>
                            <span className="font-mono text-emerald-400/90">{item.room}</span>
                          </div>
                          <h4 className="text-xs sm:text-sm font-semibold text-white mt-1">
                            {item.subject}
                          </h4>
                          <span className="text-[11px] text-slate-400">Instructor: {item.faculty}</span>
                        </div>

                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-medium ${
                          item.status.includes('Changed')
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
