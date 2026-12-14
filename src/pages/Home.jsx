import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import profilePic from '../assets/hareeshjr.jpeg';
import { useTheme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';

import PageLoader from '../components/animations/PageLoader';
import ScrollProgress from '../components/animations/ScrollProgress';
import CustomCursor from '../components/animations/CustomCursor';
import Navbar from '../components/navigation/Navbar';
import MarqueeBanner from '../components/common/MarqueeBanner';
import DeveloperRoadmap from '../components/roadmap/DeveloperRoadmap';

import HeroSection from '../sections/Hero/HeroSection';
import AboutSection from '../sections/About/AboutSection';
import SkillsSection from '../sections/Skills/SkillsSection';
import ExperienceSection from '../sections/Experience/ExperienceSection';
import ProjectsSection from '../sections/Projects/ProjectsSection';
import EducationSection from '../sections/Education/EducationSection';
import ContactSection from '../sections/Contact/ContactSection';

const Background3DStream = lazy(() => import('../components/layout/Background3DStream'));

export default function Home() {
    const [darkMode, setDarkMode] = useTheme();
    const reducedMotion = useReducedMotion();
    const [roadmapPulse, setRoadmapPulse] = useState(false);
    const pulseTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
        };
    }, []);

    const handleNavigateToRoadmap = () => {
        const roadmapEl = document.getElementById('roadmap');
        roadmapEl?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
        });

        if (!reducedMotion) {
            setRoadmapPulse(true);
            if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
            pulseTimerRef.current = setTimeout(() => setRoadmapPulse(false), 1600);
        }
    };

    const handleReturnToAbout = () => {
        const aboutEl = document.getElementById('about');
        aboutEl?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
        });
    };

    return (
        <div
            className={`relative min-h-screen transition-colors duration-300 ${
                darkMode ? 'bg-[#0a0a0c] text-neutral-100' : 'bg-[#f8f6f2] text-neutral-900'
            } overflow-x-hidden selection:bg-red-600 selection:text-white`}
        >
            <PageLoader darkMode={darkMode} name={portfolioData.profile.name} />
            <ScrollProgress />
            <CustomCursor darkMode={darkMode} />

            {/* 3D Dynamic Background Stream (lazy loaded so initial paint stays fast) */}
            <Suspense fallback={null}>
                <Background3DStream darkMode={darkMode} />
            </Suspense>

            {/* Main Content Layer */}
            <div className="relative z-10">
                <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

                <main>
                    <HeroSection profile={portfolioData.profile} darkMode={darkMode} />

                    <MarqueeBanner items={portfolioData.ticker} />

                    <AboutSection
                        profile={portfolioData.profile}
                        profilePic={profilePic}
                        darkMode={darkMode}
                        onNavigateToRoadmap={handleNavigateToRoadmap}
                    />

                    <DeveloperRoadmap
                        highlightPulse={roadmapPulse}
                        onReturnToAbout={handleReturnToAbout}
                    />

                    <SkillsSection skills={portfolioData.skills} darkMode={darkMode} />

                    <ExperienceSection
                        experience={portfolioData.experience}
                        darkMode={darkMode}
                    />

                    <ProjectsSection projects={portfolioData.projects} darkMode={darkMode} />

                    <EducationSection
                        education={portfolioData.education}
                        darkMode={darkMode}
                    />

                    <ContactSection
                        contact={portfolioData.contact}
                        profileName={portfolioData.profile.name}
                        darkMode={darkMode}
                    />
                </main>
            </div>
        </div>
    );
}
