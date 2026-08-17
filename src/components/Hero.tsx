import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  Send,
  Code2,
  GraduationCap,
  Cloud,
  Sparkles,
  MapPin,
  CheckCircle2,
  Cpu,
  Layers,
  Terminal
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const Hero: React.FC = () => {
  const { profile, handleDownloadResume } = usePortfolio();
  const heroRef = useRef<HTMLElement>(null);
  const userPhoto = 'https://i.postimg.cc/4xRT7c5Z/Whats-App-Image-2026-08-17-at-9-20-12-AM.jpg';

  // 3D Tilt state for the creative photo card
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const centerX = card.left + card.width / 2;
    const centerY = card.top + card.height / 2;
    const rotateX = ((e.clientY - centerY) / (card.height / 2)) * -8;
    const rotateY = ((e.clientX - centerX) / (card.width / 2)) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Parallax and scroll transitions (snappy & optimized)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.97]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, -25]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Snappy, fast animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.02,
      },
    },
  };

  const fastItemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#060807]"
    >
      {/* CREATIVE AMBIENT GLOW BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Subtle Ambient Vignette Background Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.18),rgba(6,8,7,0.95))]" />
        
        {/* Ambient Neon Orbs */}
        <div className="absolute top-1/4 -left-20 w-[550px] h-[550px] bg-emerald-500/15 blur-[120px] rounded-full" />
        <div className="absolute top-1/3 -right-20 w-[600px] h-[600px] bg-teal-500/15 blur-[130px] rounded-full" />
        <div className="absolute bottom-10 left-1/3 w-[500px] h-[400px] bg-emerald-600/10 blur-[110px] rounded-full" />

        {/* Cyber Dots Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b9810a_1px,transparent_1px),linear-gradient(to_bottom,#10b9810a_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
      </div>

      {/* MAIN HERO CONTENT */}
      <motion.div 
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center my-auto z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-4 sm:py-6">
          
          {/* Left Column: Introduction & Call-to-Actions */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-5 text-left"
          >
            {/* Status Pill Badge with Live Indicator */}
            <motion.div variants={fastItemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 backdrop-blur-xl border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 font-medium shadow-lg shadow-emerald-950/50">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                <span className="font-mono">{profile.statusBadge || 'Open for SDE Internships & Full-Time Roles'}</span>
              </div>
            </motion.div>

            {/* Greeting & Headline */}
            <motion.div variants={fastItemVariants} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-mono text-emerald-400 font-semibold tracking-wide">
                  Hello World, I'm
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-slate-800/80 border border-slate-700 text-xs font-mono text-slate-300">
                  Batch 2024–2028
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-white flex items-center gap-3 flex-wrap">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-200 to-teal-300 drop-shadow-[0_0_35px_rgba(16,185,129,0.35)]">
                  {profile.name || 'Harsh Raj'}
                </span>
                <motion.span 
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }}
                  className="inline-block origin-bottom-right"
                >
                  👋
                </motion.span>
              </h1>
            </motion.div>

            {/* Subtitle & College Info */}
            <motion.div variants={fastItemVariants} className="space-y-2">
              <h2 className="text-lg sm:text-2xl font-bold text-slate-200 tracking-tight">
                {profile.title || 'BTech CSE Student | Software Developer | Cloud & AI Enthusiast'}
              </h2>
              
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-emerald-500/20 text-emerald-300">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{profile.university || 'ITS Engineering College'}</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{profile.location || 'Greater Noida'}</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
                  <span>Passing 2024–2028</span>
                </span>
              </div>
            </motion.div>

            {/* Concise Bio */}
            <motion.div variants={fastItemVariants}>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl bg-slate-950/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 backdrop-blur-md">
                Computer Science undergraduate (2024–28) passionate about building high-performance full-stack web applications, scalable cloud microservices, and solving complex algorithmic challenges.
              </p>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div variants={fastItemVariants} className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative overflow-hidden flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm shadow-lg transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] hover:border-emerald-400/50"
              >
                <Send className="w-4 h-4 text-emerald-400" />
                <span>Contact Me</span>
              </button>

              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-medium text-sm transition-all duration-150 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Resume (PDF)</span>
              </button>
            </motion.div>

            {/* Social Links Row */}
            <motion.div variants={fastItemVariants} className="flex items-center gap-3 pt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all duration-150 hover:-translate-y-0.5 shadow-md"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all duration-150 hover:-translate-y-0.5 shadow-md"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all duration-150 hover:-translate-y-0.5 shadow-md"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <span className="text-xs font-mono text-slate-400 ml-2 truncate">
                {profile.email}
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: CREATIVE 3D FLOATING PHOTO SHOWCASE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative py-6 lg:py-0"
          >
            {/* Holographic / Glowing Ambient Aura */}
            <div className="absolute inset-0 max-w-sm mx-auto bg-gradient-to-tr from-emerald-500/25 via-teal-500/20 to-amber-500/15 rounded-3xl blur-2xl -z-10 animate-pulse" />

            {/* Interactive 3D Tilt Card */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out'
              }}
              className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-3xl bg-slate-900/90 border-2 border-emerald-500/40 p-3 sm:p-3.5 shadow-2xl shadow-emerald-950/80 backdrop-blur-2xl group cursor-pointer"
            >
              {/* Card Header Top Bar (Terminal / Tech HUD Style) */}
              <div className="flex items-center justify-between pb-2.5 px-2 border-b border-slate-800/80 mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] font-mono text-slate-400 ml-2">harsh_raj.dev</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  CSE 2024–28
                </span>
              </div>

              {/* Photo Container with Stylized Rounded Bevel */}
              <div className="relative aspect-[4/4.8] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner">
                <img
                  src={userPhoto}
                  alt={profile.name || 'Harsh Raj'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Subtle Gradient Shadow at bottom for crisp text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />

                {/* Cyber Corner Accents */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-emerald-400/80 pointer-events-none" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-emerald-400/80 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-emerald-400/80 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-emerald-400/80 pointer-events-none" />

                {/* Floating Bottom Card Over Photo */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 border border-white/10 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-sm tracking-tight">{profile.name}</h3>
                    <p className="text-[11px] font-mono text-emerald-300">BTech CSE • 2024–2028</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Floating Orbital Badge 1: Top Left (Floating outside slightly) */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -left-4 sm:-left-6 px-3.5 py-2 rounded-2xl bg-slate-950/95 border border-emerald-500/50 shadow-xl backdrop-blur-xl flex items-center gap-2 text-xs font-mono text-emerald-300 z-20"
              >
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                <span>BTech CSE 2024–28</span>
              </motion.div>

              {/* Floating Orbital Badge 2: Bottom Right (Floating outside slightly) */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-4 sm:-right-6 px-3.5 py-2 rounded-2xl bg-slate-950/95 border border-amber-500/40 shadow-xl backdrop-blur-xl flex items-center gap-2 text-xs font-mono text-amber-300 z-20"
              >
                <Cloud className="w-4 h-4 text-amber-400" />
                <span>AWS & Full-Stack</span>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Fast Responsive Bottom Stat Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center px-2 pt-2 sm:pt-0">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tracking-tight">
                3+
              </span>
              <span className="text-xs text-slate-300 mt-0.5 font-medium">Projects Built & Deployed</span>
              <Code2 className="w-4 h-4 text-emerald-400 mt-1.5" />
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center px-2 pt-2 sm:pt-0">
              <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                2024 – 2028
              </span>
              <span className="text-xs text-slate-300 mt-0.5 font-medium">BTech CSE Graduation</span>
              <GraduationCap className="w-4 h-4 text-emerald-400 mt-1.5" />
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center px-2 pt-2 sm:pt-0">
              <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                AWS Certified
              </span>
              <span className="text-xs text-slate-300 mt-0.5 font-medium">Cloud Architecture</span>
              <Cloud className="w-4 h-4 text-amber-400 mt-1.5" />
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center px-2 pt-2 sm:pt-0">
              <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                DSA & Web Tech
              </span>
              <span className="text-xs text-slate-300 mt-0.5 font-medium">Core Problem Solving</span>
              <Cpu className="w-4 h-4 text-emerald-400 mt-1.5" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Animated Fast Scroll Down Trigger */}
      <div className="mt-4 flex flex-col items-center justify-center gap-1 z-10">
        <button
          onClick={() => scrollToSection('about')}
          className="group flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <div className="w-4 h-7 rounded-full border border-slate-700 group-hover:border-emerald-400/60 flex items-start justify-center p-0.5">
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 bg-emerald-400 rounded-full"
            />
          </div>
          <span className="text-[10px] font-mono tracking-wider uppercase opacity-80 group-hover:opacity-100">
            Scroll
          </span>
        </button>
      </div>
    </section>
  );
};
