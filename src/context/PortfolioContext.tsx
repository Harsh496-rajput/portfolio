import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProfileData, Project, Skill, Certification, ExperienceItem, EducationItem } from '../types';
import {
  defaultProfile,
  defaultProjects,
  defaultSkills,
  defaultCertifications,
  defaultExperiences,
  defaultEducation,
} from '../data/portfolioData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface PortfolioContextType {
  profile: ProfileData;
  updateProfile: (updated: Partial<ProfileData>) => void;
  resetProfile: () => void;
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  experiences: ExperienceItem[];
  education: EducationItem;
  
  // Modals
  activeProjectModal: Project | null;
  openProjectModal: (project: Project) => void;
  closeProjectModal: () => void;
  
  isResumeModalOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
  
  isCustomizeModalOpen: boolean;
  openCustomizeModal: () => void;
  closeCustomizeModal: () => void;

  // Active navigation tracking
  activeSection: string;
  setActiveSection: (section: string) => void;

  // Theme Accent
  accentColor: 'emerald' | 'amber' | 'violet' | 'rose';
  setAccentColor: (color: 'emerald' | 'amber' | 'violet' | 'rose') => void;

  // Toasts
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Download Resume Trigger
  handleDownloadResume: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem('portfolio_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.avatarUrl) {
          parsed.avatarUrl = defaultProfile.avatarUrl;
        }
        return parsed;
      }
      return defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [accentColor, setAccentColor] = useState<'emerald' | 'amber' | 'violet' | 'rose'>('emerald');
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('portfolio_user_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const updateProfile = (updated: Partial<ProfileData>) => {
    setProfile(prev => ({ ...prev, ...updated }));
    showToast('Profile details updated!', 'success');
  };

  const resetProfile = () => {
    setProfile(defaultProfile);
    showToast('Profile reset to initial placeholders.', 'info');
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleDownloadResume = () => {
    // Generate an ATS-friendly HTML/Text resume representation or trigger printable view
    const element = document.createElement('a');
    const resumeContent = `
========================================================================
                      ${profile.name.toUpperCase()}
       ${profile.title}
========================================================================
Email: ${profile.email} | Location: ${profile.location}
GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}

------------------------------------------------------------------------
CAREER OBJECTIVE
------------------------------------------------------------------------
${profile.careerObjective}

------------------------------------------------------------------------
EDUCATION
------------------------------------------------------------------------
${defaultEducation.degree} in ${defaultEducation.field}
${defaultEducation.institution} | ${defaultEducation.duration} | CGPA: ${defaultEducation.score}
Relevant Coursework: ${defaultEducation.coursework.join(', ')}

------------------------------------------------------------------------
TECHNICAL SKILLS
------------------------------------------------------------------------
* Programming Languages: Java, Python, JavaScript, TypeScript, C/C++
* Web Development: React, Next.js, HTML5, CSS3, Tailwind CSS, Node.js, Express, PostgreSQL
* Cloud & Tools: AWS (EC2, S3, Lambda), Git, GitHub, Docker, Linux/Bash, VS Code, Postman

------------------------------------------------------------------------
KEY PROJECTS
------------------------------------------------------------------------
1. ${defaultProjects[0].title}
   - ${defaultProjects[0].description}
   - Tech: ${defaultProjects[0].tags.join(', ')}
   - Metrics: ${defaultProjects[0].metrics?.map(m => `${m.label}: ${m.value}`).join(' | ')}

2. ${defaultProjects[1].title}
   - ${defaultProjects[1].description}
   - Tech: ${defaultProjects[1].tags.join(', ')}
   - Metrics: ${defaultProjects[1].metrics?.map(m => `${m.label}: ${m.value}`).join(' | ')}

3. ${defaultProjects[2].title}
   - ${defaultProjects[2].description}
   - Tech: ${defaultProjects[2].tags.join(', ')}

------------------------------------------------------------------------
EXPERIENCE & LEADERSHIP
------------------------------------------------------------------------
* ${defaultExperiences[0].role} - ${defaultExperiences[0].organization} (${defaultExperiences[0].duration})
  - ${defaultExperiences[0].bullets.join('\n  - ')}

* ${defaultExperiences[1].role} - ${defaultExperiences[1].organization} (${defaultExperiences[1].duration})
  - ${defaultExperiences[1].bullets.join('\n  - ')}

------------------------------------------------------------------------
CERTIFICATIONS
------------------------------------------------------------------------
${defaultCertifications.map(c => `* ${c.title} - ${c.organization} (${c.date}) [ID: ${c.credentialId}]`).join('\n')}
========================================================================
`;
    const file = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${profile.name.replace(/[^a-zA-Z0-9]/g, '_')}_Resume.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('Resume generated and downloaded successfully!', 'success');
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        updateProfile,
        resetProfile,
        projects: defaultProjects,
        skills: defaultSkills,
        certifications: defaultCertifications,
        experiences: defaultExperiences,
        education: defaultEducation,
        
        activeProjectModal,
        openProjectModal: (project) => setActiveProjectModal(project),
        closeProjectModal: () => setActiveProjectModal(null),

        isResumeModalOpen,
        openResumeModal: () => setIsResumeModalOpen(true),
        closeResumeModal: () => setIsResumeModalOpen(false),

        isCustomizeModalOpen,
        openCustomizeModal: () => setIsCustomizeModalOpen(true),
        closeCustomizeModal: () => setIsCustomizeModalOpen(false),

        activeSection,
        setActiveSection,

        accentColor,
        setAccentColor,

        toasts,
        showToast,
        dismissToast,

        handleDownloadResume,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
