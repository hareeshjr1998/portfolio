import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { developerJourneyLevels } from '../../data/developerJourney';
import { roadmapContainerReveal } from '../../animations/roadmapAnimations';
import { VIEWPORT_ONCE } from '../../animations/animationConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import RoadmapPath from './RoadmapPath';
import { buildRoadmapGeometry } from '../../utils/roadmapGeometry';
import RoadmapCheckpoint from './RoadmapCheckpoint';
import RoadmapPopup from './RoadmapPopup';
import RoadmapControls from './RoadmapControls';

const AUTO_PLAY_MS = 2800;

const AMBIENT_STARS = [
    { id: 'st-1', top: '14%', left: '10%' },
    { id: 'st-2', top: '22%', right: '18%' },
    { id: 'st-3', top: '65%', left: '24%' },
    { id: 'st-4', top: '78%', right: '12%' },
    { id: 'st-5', top: '40%', left: '52%' },
    { id: 'st-6', top: '16%', left: '72%' },
];

export default function DeveloperRoadmap({
    levels = developerJourneyLevels,
    highlightPulse = false,
    onReturnToAbout,
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isInViewport, setIsInViewport] = useState(false);
    const [isTabActive, setIsTabActive] = useState(() =>
        typeof document !== 'undefined' ? !document.hidden : true
    );

    const sectionRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const geometry = useMemo(() => buildRoadmapGeometry(levels.length), [levels.length]);
    const activeItem = levels[activeIndex] || levels[0];
    const isPausedByEnv = isPlaying && (!isInViewport || !isTabActive);
    const canAdvanceAutomatically = isPlaying && isInViewport && isTabActive && !reducedMotion;

    // Observe viewport visibility to auto-pause when off-screen
    useEffect(() => {
        const node = sectionRef.current;
        if (!node || typeof IntersectionObserver === 'undefined') return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInViewport(entry.isIntersecting);
            },
            { threshold: 0.18 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    // Pause autoplay when browser tab becomes inactive
    useEffect(() => {
        const onVisibility = () => setIsTabActive(!document.hidden);
        document.addEventListener('visibilitychange', onVisibility);
        return () => document.removeEventListener('visibilitychange', onVisibility);
    }, []);

    // Auto-play progression loop (bounded; stops cleanly at final level)
    useEffect(() => {
        if (!canAdvanceAutomatically) return undefined;

        const timer = setInterval(() => {
            setActiveIndex((prev) => {
                if (prev >= levels.length - 1) {
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, AUTO_PLAY_MS);

        return () => clearInterval(timer);
    }, [canAdvanceAutomatically, levels.length]);

    // Smoothly scroll the horizontal roadmap viewport to center the selected checkpoint
    useEffect(() => {
        const scroller = scrollContainerRef.current;
        const point = geometry.points[activeIndex];
        if (!scroller || !point) return;

        const targetLeft = Math.max(0, point.x - scroller.clientWidth / 2);
        scroller.scrollTo({
            left: targetLeft,
            behavior: reducedMotion ? 'auto' : 'smooth',
        });
    }, [activeIndex, geometry.points, reducedMotion]);

    const handleSelectCheckpoint = (idx) => {
        setIsPlaying(false);
        setActiveIndex(idx);
    };

    const handlePrev = () => {
        setIsPlaying(false);
        setActiveIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setIsPlaying(false);
        setActiveIndex((prev) => Math.min(levels.length - 1, prev + 1));
    };

    const handleRestart = () => {
        setActiveIndex(0);
        if (!reducedMotion) {
            setIsPlaying(true);
        }
    };

    const handleTogglePlay = () => {
        if (reducedMotion) return;
        if (!isPlaying && activeIndex >= levels.length - 1) {
            setActiveIndex(0);
        }
        setIsPlaying((prev) => !prev);
    };

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            handleNext();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            handlePrev();
        }
    };

    return (
        <section
            ref={sectionRef}
            id="roadmap"
            onKeyDown={handleKeyDown}
            className="scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto"
        >
            <motion.div
                variants={reducedMotion ? undefined : roadmapContainerReveal}
                initial={reducedMotion ? false : 'hidden'}
                whileInView={reducedMotion ? undefined : 'visible'}
                viewport={VIEWPORT_ONCE}
                className={`relative overflow-hidden rounded-3xl border bg-[#07080d] text-white p-5 sm:p-8 lg:p-10 shadow-2xl transition-all duration-500 ${
                    highlightPulse
                        ? 'border-red-500 shadow-[0_0_55px_rgba(220,38,38,0.45)]'
                        : 'border-neutral-800'
                }`}
            >
                {/* Cinematic Starfield & Cyber Grid Backdrop */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-red-600/15 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl"
                />
                {!reducedMotion &&
                    AMBIENT_STARS.map((star, idx) => (
                        <span
                            key={star.id}
                            style={{
                                top: star.top,
                                left: star.left,
                                right: star.right,
                                animationDelay: `${idx * 0.7}s`,
                            }}
                            className="web-particle pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-red-400/60"
                        />
                    ))}

                <div className="relative z-10 space-y-6">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <span className="text-xs font-black tracking-widest text-red-500 uppercase block mb-1.5">
                                Interactive Game Map • {levels.length} Levels
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white">
                                Developer Journey Roadmap
                            </h2>
                            <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 max-w-2xl">
                                From Node.js fundamentals to Backend Engineering, Linux, Cloud Ops,
                                CI/CD, and Agentic AI — click any checkpoint or press Auto Play.
                            </p>
                        </div>

                        {onReturnToAbout && (
                            <button
                                type="button"
                                onClick={onReturnToAbout}
                                className="self-start md:self-auto px-3.5 py-2 rounded-xl border border-red-600/40 bg-red-600/10 hover:bg-red-600/20 text-xs font-mono font-bold uppercase tracking-wider text-red-300 transition-colors cursor-pointer"
                            >
                                ↑ Swing Back to About
                            </button>
                        )}
                    </div>

                    {/* Controls Bar */}
                    <RoadmapControls
                        activeIndex={activeIndex}
                        total={levels.length}
                        isPlaying={isPlaying && !isPausedByEnv}
                        isPausedByEnv={isPausedByEnv}
                        onTogglePlay={handleTogglePlay}
                        onRestart={handleRestart}
                        onPrev={handlePrev}
                        onNext={handleNext}
                    />

                    {/* Curved Horizontal Scrollable Game Map */}
                    <div
                        ref={scrollContainerRef}
                        className="roadmap-scroll-track relative w-full overflow-x-auto rounded-2xl border border-neutral-800/90 bg-[#05060a]/90 py-4"
                        aria-label="Developer journey interactive horizontal map"
                    >
                        <div
                            className="relative mx-auto"
                            style={{
                                width: `${geometry.totalWidth}px`,
                                height: `${geometry.height}px`,
                            }}
                        >
                            <RoadmapPath geometry={geometry} activeIndex={activeIndex} />

                            {levels.map((item, idx) => (
                                <RoadmapCheckpoint
                                    key={item.id}
                                    item={item}
                                    index={idx}
                                    point={geometry.points[idx]}
                                    isActive={idx === activeIndex}
                                    onSelect={handleSelectCheckpoint}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Interactive Level Detail Popup */}
                    <RoadmapPopup
                        item={activeItem}
                        index={activeIndex}
                        total={levels.length}
                        onPrev={handlePrev}
                        onNext={handleNext}
                    />
                </div>
            </motion.div>
        </section>
    );
}
