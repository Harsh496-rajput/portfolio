import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Download, 
  Printer, 
  FileText, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Award, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Sparkles 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ResumeModal: React.FC = () => {
  const { 
    isResumeModalOpen, 
    closeResumeModal, 
    profile, 
    education, 
    experiences, 
    projects, 
    certifications,
    handleDownloadResume 
  } = usePortfolio();

  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isResumeModalOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:p-0 print:m-0">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeResumeModal}
          className="fixed inset-0 bg-black/85 backdrop-blur-md print:hidden"
        />

        {/* Modal Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/90 z-10 flex flex-col my-auto print:max-w-none print:max-h-none print:rounded-none print:border-none print:bg-white print:text-black"
        >
          {/* Top Control Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between p-4 sm:px-6 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 print:hidden">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-white text-sm sm:text-base">
                Curriculum Vitae / Resume
              </span>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">
                (ATS-Formatted)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>

              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>

              <button
                onClick={closeResumeModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-2"
                aria-label="Close resume viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable / Rendered Resume Document */}
          <div 
            ref={resumeRef}
            className="p-6 sm:p-10 space-y-8 bg-[#090b10] text-slate-200 print:bg-white print:text-slate-900 print:p-8"
          >
            {/* Resume Header */}
            <div className="text-center pb-6 border-b border-slate-800 print:border-slate-300">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-black tracking-tight">
                {profile.name}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-emerald-400 print:text-slate-700 font-semibold mt-1">
                {profile.title}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 print:text-slate-600 mt-3 font-mono">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  {profile.email}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {profile.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Github className="w-3.5 h-3.5 text-slate-500" />
                  {profile.github}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 text-slate-500" />
                  {profile.linkedin}
                </span>
              </div>
            </div>

            {/* Career Objective */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Career Objective</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed">
                {profile.careerObjective}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </h2>
              <div className="p-4 rounded-xl bg-slate-950/60 print:bg-slate-50 border border-slate-800/80 print:border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                  <span className="font-bold text-white print:text-black">
                    {education.degree} in {education.field}
                  </span>
                  <span className="font-mono text-slate-400 print:text-slate-600">
                    {education.duration}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 print:text-slate-700 mt-1">
                  <span>{profile.university}</span>
                  <span className="font-semibold text-emerald-400 print:text-slate-900 font-mono">CGPA: {education.score}</span>
                </div>
                <p className="text-xs text-slate-400 print:text-slate-600 mt-2">
                  <strong>Coursework:</strong> {education.coursework.join(', ')}
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5" />
                <span>Technical Skills</span>
              </h2>
              <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-800">
                <div>
                  <strong className="text-white print:text-black">Languages:</strong> Java, Python, JavaScript, TypeScript, C/C++, SQL
                </div>
                <div>
                  <strong className="text-white print:text-black">Web & Frontend:</strong> React, Next.js, HTML5, CSS3, Tailwind CSS, Responsive Design
                </div>
                <div>
                  <strong className="text-white print:text-black">Backend & Database:</strong> Node.js, Express, PostgreSQL, RESTful APIs, WebSockets
                </div>
                <div>
                  <strong className="text-white print:text-black">Cloud & Tools:</strong> AWS (EC2, S3, Lambda, IAM), Git, GitHub, Docker, Linux, VS Code, Postman
                </div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5" />
                <span>Key Projects</span>
              </h2>
              <div className="space-y-4">
                {projects.slice(0, 3).map((proj) => (
                  <div key={proj.id} className="text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-white print:text-black">
                      <span>{proj.title}</span>
                      <span className="font-mono text-slate-400 print:text-slate-600 font-normal">
                        {proj.tags.slice(0, 4).join(', ')}
                      </span>
                    </div>
                    <p className="text-slate-300 print:text-slate-700 mt-1 leading-relaxed">
                      {proj.description}
                    </p>
                    <ul className="list-disc list-inside mt-1 text-slate-400 print:text-slate-600 space-y-0.5">
                      {proj.features.slice(0, 2).map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experience & Leadership</span>
              </h2>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-white print:text-black">
                      <span>{exp.role} — {exp.organization}</span>
                      <span className="font-mono text-slate-400 print:text-slate-600 font-normal">{exp.duration}</span>
                    </div>
                    <ul className="list-disc list-inside mt-1.5 text-slate-300 print:text-slate-700 space-y-1">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xs font-mono text-emerald-400 print:text-slate-900 font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <Award className="w-3.5 h-3.5" />
                <span>Certifications</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-800">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-2.5 rounded-lg bg-slate-950/40 print:bg-slate-50 border border-slate-800 print:border-slate-200">
                    <strong className="text-white print:text-black">{cert.title}</strong>
                    <div className="text-slate-400 print:text-slate-600 text-[11px] font-mono mt-0.5">
                      {cert.organization} • {cert.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
