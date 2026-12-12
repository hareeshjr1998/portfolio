import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ParallaxLayer from '../../components/animations/ParallaxLayer';
import ScrollReveal from '../../components/animations/ScrollReveal';
import SpiderWebBackground from '../../components/spiderman/SpiderWebBackground';
import SpiderManCharacter from '../../components/spiderman/SpiderManCharacter';
import SpiderManSpeechBubble from '../../components/spiderman/SpiderManSpeechBubble';
import WebShootAnimation from '../../components/spiderman/WebShootAnimation';
import { ANIMATION_EASE, SPRING_SNAPPY, VIEWPORT_LIST, VIEWPORT_ONCE } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const POSES = ['hanging', 'landing', 'shooting'];

export default function AboutSection({
    profile,
    profilePic,
    darkMode,
    externalPose,
    onSwingToRoadmap,
}) {
    const panelRef = useRef(null);
    const spideyAnchorRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const [poseIndex, setPoseIndex] = useState(0);
    const [shots, setShots] = useState([]);
    const shotTimersRef = useRef([]);

    const activePose = externalPose || POSES[poseIndex];

    useEffect(() => {
        const timers = shotTimersRef.current;
        return () => {
            timers.forEach(clearTimeout);
        };
    }, []);

    const triggerWebShot = (clientX, clientY) => {
        if (reducedMotion || !panelRef.current) return;

        const panelRect = panelRef.current.getBoundingClientRect();
        const anchorRect = spideyAnchorRef.current?.getBoundingClientRect();

        const fromX = anchorRect
            ? anchorRect.left - panelRect.left + anchorRect.width * 0.55
            : panelRect.width * 0.78;
        const fromY = anchorRect
            ? anchorRect.top - panelRect.top + anchorRect.height * 0.45
            : 120;

        const toX =
            typeof clientX === 'number'
                ? clientX - panelRect.left
                : panelRect.width * 0.35;
        const toY =
            typeof clientY === 'number'
                ? clientY - panelRect.top
                : panelRect.height * 0.52;

        const id = `${Date.now()}-${Math.random()}`;
        setShots((prev) => [...prev.slice(-2), { id, fromX, fromY, toX, toY }]);

        const timer = setTimeout(() => {
            setShots((prev) => prev.filter((item) => item.id !== id));
        }, 700);
        shotTimersRef.current.push(timer);
    };

    const handleCharacterInteract = (event) => {
        setPoseIndex((prev) => (prev + 1) % POSES.length);
        triggerWebShot(event?.clientX, event?.clientY);
    };

    const handleCardWebInteract = (event) => {
        triggerWebShot(event.clientX, event.clientY);
    };

    const cardSurface = darkMode
        ? 'bg-neutral-900/80 border-neutral-800'
        : 'bg-white/90 border-neutral-200 shadow-sm';

    return (
        <section
            id="about"
            className="scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto"
        >
            <div
                ref={panelRef}
                className={`relative overflow-hidden rounded-3xl border p-5 sm:p-8 lg:p-12 backdrop-blur-[2px] ${
                    darkMode
                        ? 'bg-[#0b0c12]/88 border-red-900/35 shadow-2xl shadow-red-950/20'
                        : 'bg-white/85 border-red-200/80 shadow-xl'
                }`}
            >
                {/* Full-Panel Spider-Web Environment */}
                <SpiderWebBackground darkMode={darkMode} />

                {/* Dynamic Web-Shooting Overlay */}
                <WebShootAnimation shots={shots} darkMode={darkMode} />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Column: Preserved Profile Info & Interactive Web Cards */}
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                        <ScrollReveal variant="fadeRight">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <span className="h-[2px] w-6 bg-red-600" />
                                    <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                        {profile.aboutSubheading}
                                    </span>
                                </div>
                                <span
                                    className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${
                                        darkMode
                                            ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                                            : 'bg-white border-neutral-200 text-neutral-700'
                                    }`}
                                >
                                    {profile.location}
                                </span>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal variant="fadeUp" delay={0.05}>
                            <h2
                                className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${
                                    darkMode ? 'text-white' : 'text-neutral-900'
                                }`}
                            >
                                {profile.name}
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal variant="fadeUp" delay={0.1}>
                            <div className="space-y-3">
                                <p
                                    className={`leading-relaxed text-sm sm:text-base ${
                                        darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                    }`}
                                >
                                    {profile.bioParagraph1}
                                </p>
                                <p
                                    className={`leading-relaxed text-sm ${
                                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}
                                >
                                    {profile.bioParagraph2}
                                </p>
                                <p
                                    className={`leading-relaxed text-sm ${
                                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}
                                >
                                    {profile.bioParagraph3}
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Technical Telemetry Metrics */}
                        <motion.div
                            variants={reducedMotion ? undefined : staggerContainer}
                            initial={reducedMotion ? false : 'hidden'}
                            whileInView={reducedMotion ? undefined : 'visible'}
                            viewport={VIEWPORT_LIST}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
                        >
                            {profile.stats.map((stat) => (
                                <motion.div
                                    key={stat.label}
                                    variants={reducedMotion ? undefined : staggerItem}
                                    whileHover={reducedMotion ? undefined : { y: -3 }}
                                    onClick={handleCardWebInteract}
                                    className={`spider-web-card p-3.5 rounded-xl border transition-colors cursor-pointer hover:border-red-500/50 ${cardSurface}`}
                                >
                                    <span className="text-lg sm:text-xl font-black font-mono text-red-600 block">
                                        {stat.value}
                                    </span>
                                    <span
                                        className={`text-[10px] font-bold uppercase tracking-wider ${
                                            darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}
                                    >
                                        {stat.label}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Core Engineering Architecture Grid */}
                        <motion.div
                            variants={reducedMotion ? undefined : staggerContainer}
                            initial={reducedMotion ? false : 'hidden'}
                            whileInView={reducedMotion ? undefined : 'visible'}
                            viewport={VIEWPORT_LIST}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                        >
                            {profile.architectureFocus.map((item) => (
                                <motion.div
                                    key={item.title}
                                    variants={reducedMotion ? undefined : staggerItem}
                                    whileHover={reducedMotion ? undefined : { y: -3 }}
                                    onClick={handleCardWebInteract}
                                    className={`spider-web-card p-4 rounded-xl border transition-colors cursor-pointer ${
                                        darkMode
                                            ? 'bg-neutral-900/60 border-neutral-800 hover:border-red-600/50'
                                            : 'bg-white/85 border-neutral-200 hover:border-red-400 shadow-sm'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                        <h3
                                            className={`text-xs font-black uppercase tracking-wider ${
                                                darkMode ? 'text-white' : 'text-neutral-900'
                                            }`}
                                        >
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p
                                        className={`text-xs leading-relaxed ${
                                            darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}
                                    >
                                        {item.detail}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Action Bar: Web Shoot & Roadmap Swing Transition */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            {onSwingToRoadmap && (
                                <motion.button
                                    type="button"
                                    onClick={onSwingToRoadmap}
                                    whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                                    transition={SPRING_SNAPPY}
                                    className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-red-600/30 transition-colors cursor-pointer"
                                >
                                    Swing to Developer Roadmap ↓
                                </motion.button>
                            )}
                            <button
                                type="button"
                                onClick={handleCharacterInteract}
                                className={`px-4 py-3 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                                    darkMode
                                        ? 'border-neutral-700 bg-neutral-900/80 text-neutral-200 hover:border-red-500/60'
                                        : 'border-neutral-300 bg-white text-neutral-800 hover:border-red-400'
                                }`}
                            >
                                Pose: {activePose} • Thwip!
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Spider-Man Character + Animated Speech Bubble + Portrait */}
                    <div className="lg:col-span-5 flex flex-col items-center space-y-4">
                        <div
                            ref={spideyAnchorRef}
                            className="relative w-full flex flex-col items-center justify-center pt-2"
                        >
                            <SpiderManCharacter
                                pose={activePose}
                                containerRef={panelRef}
                                onInteract={handleCharacterInteract}
                            />

                            {/* Compact Portrait Avatar Badge anchored neatly beside Spider-Man */}
                            <ParallaxLayer offset={10} className="mt-2">
                                <motion.div
                                    initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                                    whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                                    viewport={VIEWPORT_ONCE}
                                    transition={{ duration: 0.6, ease: ANIMATION_EASE }}
                                    className="flex items-center gap-3.5 px-3.5 py-2 rounded-2xl border border-red-600/40 bg-black/45 backdrop-blur-md shadow-lg"
                                >
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-red-500 shrink-0">
                                        <img
                                            src={profilePic}
                                            alt={profile.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover object-center"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <span className="block text-xs font-black tracking-wider uppercase text-white">
                                            {profile.name}
                                        </span>
                                        <span className="block text-[10px] font-mono text-red-400 uppercase tracking-wider">
                                            Backend Developer • 3+ Yrs
                                        </span>
                                    </div>
                                </motion.div>
                            </ParallaxLayer>
                        </div>

                        {/* Animated Speech Bubble */}
                        <SpiderManSpeechBubble
                            darkMode={darkMode}
                            className="w-full max-w-md"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
