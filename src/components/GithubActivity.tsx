import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  GitCommit, 
  Flame, 
  Code2, 
  ExternalLink, 
  GitBranch
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { sampleGithubActivity } from '../data/portfolioData';

export const GithubActivity: React.FC = () => {
  const { profile } = usePortfolio();
  const [hoveredCell, setHoveredCell] = useState<{ count: number; date: string } | null>(null);

  // Generate 52 weeks of realistic contribution cells
  const weeks = 52;
  const daysPerWeek = 7;
  
  const contributionGrid = React.useMemo(() => {
    const grid: { count: number; level: number; date: string }[][] = [];
    const now = new Date();

    for (let w = weeks - 1; w >= 0; w--) {
      const weekCols = [];
      for (let d = 0; d < daysPerWeek; d++) {
        const dayOffset = w * 7 + (6 - d);
        const cellDate = new Date(now.getTime() - dayOffset * 24 * 60 * 60 * 1000);
        const dayOfWeek = cellDate.getDay(); // 0 is Sunday
        const dateStr = cellDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        // Deterministic pseudo-random commit count (weighted towards active weekdays)
        const seed = (w * 13 + d * 7 + 19) % 100;
        let count = 0;
        if (dayOfWeek >= 1 && dayOfWeek <= 5) {
          if (seed > 20) count = (seed % 6) + 1;
        } else {
          if (seed > 55) count = (seed % 4) + 1;
        }

        let level = 0;
        if (count >= 5) level = 4;
        else if (count >= 3) level = 3;
        else if (count >= 2) level = 2;
        else if (count >= 1) level = 1;

        weekCols.push({ count, level, date: dateStr });
      }
      grid.push(weekCols);
    }
    return grid;
  }, []);

  const getCellColor = (level: number) => {
    switch (level) {
      case 4: return 'bg-emerald-400 shadow-sm shadow-emerald-400/50';
      case 3: return 'bg-emerald-500/80';
      case 2: return 'bg-emerald-700/60';
      case 1: return 'bg-emerald-900/60';
      case 0:
      default: return 'bg-slate-900 border border-slate-800/80';
    }
  };

  return (
    <section id="developer-activity" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3"
          >
            <Github className="w-3.5 h-3.5" />
            <span>DEVELOPER ACTIVITY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Open Source & Git Commit Activity
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl"
          >
            Continuous contribution history showcasing daily coding consistency, algorithmic practice, and project iteration.
          </motion.p>
        </div>

        {/* Git Contribution Heatmap Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm shadow-2xl shadow-black/30 mb-8"
        >
          {/* Header Stats */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-200">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base flex items-center gap-2">
                  <span>GitHub Contributions</span>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {sampleGithubActivity.totalContributionsThisYear} commits in the last year
                  </span>
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">
                  Consistent coding habits across academic and open-source repositories
                </p>
              </div>
            </div>

            {/* Streaks */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                <Flame className="w-4 h-4 text-amber-400" />
                <span className="text-slate-400">Current Streak:</span>
                <span className="text-amber-300 font-bold">{sampleGithubActivity.currentStreak}</span>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-slate-400">Longest:</span>
                <span className="text-orange-300 font-bold">{sampleGithubActivity.longestStreak}</span>
              </div>
            </div>
          </div>

          {/* 52-Week Heatmap Grid */}
          <div className="pt-6 overflow-x-auto pb-3">
            <div className="min-w-[700px]">
              <div className="grid grid-flow-col gap-1.5 auto-cols-max">
                {contributionGrid.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                    {week.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        onMouseEnter={() => setHoveredCell({ count: day.count, date: day.date })}
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`w-3 h-3 rounded-[3px] transition-all cursor-pointer hover:scale-125 ${getCellColor(
                          day.level
                        )}`}
                        title={`${day.count} contributions on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Heatmap Legend & Tooltip readout */}
              <div className="flex items-center justify-between mt-4 text-[11px] font-mono text-slate-400">
                <div>
                  {hoveredCell ? (
                    <span className="text-emerald-300 font-semibold">
                      {hoveredCell.count === 0 ? 'No' : hoveredCell.count} contribution{hoveredCell.count !== 1 ? 's' : ''} on {hoveredCell.date}
                    </span>
                  ) : (
                    <span className="text-slate-500">Hover over cells to view daily activity</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-slate-900 border border-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-900/60" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-700/60" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/80" />
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Split Details: Top Languages & Recent Commits Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Languages Breakdown */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-4">
              <Code2 className="w-4 h-4" />
              <span>Language Distribution</span>
            </div>

            {/* Language Progress Bar */}
            <div className="h-3 w-full rounded-full bg-slate-950 overflow-hidden flex mb-4 border border-slate-800">
              {sampleGithubActivity.topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  className="h-full"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Language List */}
            <div className="grid grid-cols-2 gap-3">
              {sampleGithubActivity.topLanguages.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="text-slate-300 font-medium">{lang.name}</span>
                  </div>
                  <span className="font-mono text-slate-400">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Commits Highlights */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
                <GitCommit className="w-4 h-4" />
                <span>Recent Commit Stream</span>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-emerald-300 transition-colors"
              >
                <span>View Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="space-y-2.5">
              {sampleGithubActivity.recentCommits.map((commit, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start justify-between gap-3 text-xs hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <GitBranch className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="font-mono text-emerald-300 font-medium block truncate">
                        {commit.repo}
                      </span>
                      <p className="text-slate-300 truncate mt-0.5">
                        {commit.message}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-slate-500 shrink-0 whitespace-nowrap text-[11px]">
                    {commit.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
