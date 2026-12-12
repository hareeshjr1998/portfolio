import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import profilePic from '../assets/hareeshjr.jpeg';
import { useTheme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ANIMATION_EASE } from '../animations/animationConfig';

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
    const [spideyPose, setSpideyPose] = useState(null);
    const [bridgeActive, setBridgeActive] = useState(false);
    const [roadmapPulse, setRoadmapPulse] = useState(false);
    const transitionTimersRef = useRef([]);

    useEffect(() => {
        const timers = transitionTimersRef.current;
        return () => timers.forEach(clearTimeout);
    }, []);

    const clearTransitionTimers = () => {
        transitionTimersRef.current.forEach(clearTimeout);
        transitionTimersRef.current = [];
    };

    const handleSwingToRoadmap = () => {
        clearTransitionTimers();

        const scrollBehavior = reducedMotion ? 'auto' : 'smooth';
        const roadmapEl = document.getElementById('roadmap');

        if (reducedMotion) {
            roadmapEl?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
            return;
        }

        // 1. Spider-Man shoots web -> 2. Web stretches -> 3. Swings -> 4. Roadmap highlights
        setSpideyPose('shooting');
        setBridgeActive(true);

        transitionTimersRef.current.push(
            setTimeout(() => {
                setSpideyPose('swinging');
                roadmapEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setRoadmapPulse(true);
            }, 260),
            setTimeout(() => {
                setBridgeActive(false);
                setSpideyPose(null);
            }, 1150),
            setTimeout(() => {
                setRoadmapPulse(false);
            }, 2100)
        );
    };

    const handleReturnToAbout = () => {
        clearTransitionTimers();

        const aboutEl = document.getElementById('about');
        if (reducedMotion) {
            aboutEl?.scrollIntoView({ behavior: 'auto', block: 'start' });
            return;
        }

        setBridgeActive(true);
        setSpideyPose('swinging');
        aboutEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });

        transitionTimersRef.current.push(
            setTimeout(() => {
                setSpideyPose('landing');
                setBridgeActive(false);
            }, 650),
            setTimeout(() => {
                setSpideyPose(null);
            }, 1450)
        );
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
                        externalPose={spideyPose}
                        onSwingToRoadmap={handleSwingToRoadmap}
                    />

                    {/* Lightweight Cinematic Web-Bridge between About & Developer Roadmap */}
                    <div
                        aria-hidden="true"
                        className="relative max-w-7xl mx-auto px-6 h-10 flex items-center justify-center pointer-events-none"
                    >
                        <div className="relative w-1 h-full flex items-center justify-center">
                            <span
                                className={`block w-[2px] h-full rounded-full transition-colors duration-300 ${
                                    darkMode ? 'bg-red-600/25' : 'bg-red-600/20'
                                }`}
                            />
                            {bridgeActive && !reducedMotion && (
                                <motion.span
                                    initial={{ scaleY: 0, opacity: 0.4 }}
                                    animate={{ scaleY: 1, opacity: 1 }}
                                    transition={{ duration: 0.45, ease: ANIMATION_EASE }}
                                    className="absolute inset-0 w-[3px] mx-auto bg-gradient-to-b from-white via-red-500 to-red-600 origin-top shadow-[0_0_16px_rgba(220,38,38,0.85)]"
                                />
                            )}
                        </div>
                    </div>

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
