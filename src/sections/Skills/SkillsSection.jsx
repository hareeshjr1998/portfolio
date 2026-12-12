import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../../components/common/SectionHeading';
import TiltCard from '../../components/animations/TiltCard';
import { ANIMATION_EASE, SPRING_SNAPPY, VIEWPORT_LIST } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function SkillsSection({ skills, darkMode }) {
    const [activeCategory, setActiveCategory] = useState('ALL');
    const reducedMotion = useReducedMotion();

    const categories = useMemo(
        () => ['ALL', ...skills.map((skill) => skill.category)],
        [skills]
    );

    const filteredSkills = useMemo(
        () =>
            skills.filter(
                (skill) => activeCategory === 'ALL' || skill.category === activeCategory
            ),
        [skills, activeCategory]
    );

    return (
        <section
            id="skills"
            className="scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto backdrop-blur-[2px]"
        >
            <SectionHeading
                eyebrow="Arsenal & Telemetry"
                title="Technical Skills."
                darkMode={darkMode}
                className="text-center mb-8 sm:mb-12"
            />

            {/* Category Filter Bar with shared layoutId active pill */}
            <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex flex-wrap justify-center gap-2 mb-10"
            >
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveCategory(category)}
                            className={`relative px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                                isActive
                                    ? 'text-white border-red-600'
                                    : darkMode
                                        ? 'bg-neutral-900/70 text-neutral-400 border-neutral-800 hover:border-red-500/50 hover:text-white'
                                        : 'bg-white/80 text-neutral-600 border-neutral-200 hover:border-red-400 hover:text-neutral-900'
                            }`}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="skills-active-tab"
                                    transition={SPRING_SNAPPY}
                                    className="absolute inset-0 rounded-lg bg-red-600 shadow-md shadow-red-600/30 -z-10"
                                />
                            )}
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Staggered Telemetry Bento Grid with 3D Tilt */}
            <motion.div
                layout={!reducedMotion}
                variants={reducedMotion ? undefined : staggerContainer}
                initial={reducedMotion ? false : 'hidden'}
                whileInView={reducedMotion ? undefined : 'visible'}
                viewport={VIEWPORT_LIST}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
                <AnimatePresence mode="popLayout">
                    {filteredSkills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            layout={!reducedMotion}
                            variants={reducedMotion ? undefined : staggerItem}
                            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                            transition={{ duration: 0.3, ease: ANIMATION_EASE }}
                            className="h-full"
                        >
                            <TiltCard
                                maxTilt={4}
                                scaleOnHover={1.02}
                                className={`spider-web-card group relative h-full p-4 sm:p-6 rounded-2xl border flex flex-col justify-between transition-colors duration-300 ${
                                    darkMode
                                        ? 'bg-neutral-900/80 border-neutral-800 hover:border-red-600/60 hover:shadow-xl hover:shadow-red-950/25'
                                        : 'bg-white/95 border-neutral-200 hover:border-red-400 shadow-sm hover:shadow-lg'
                                }`}
                            >
                                {/* Subtle Corner Web Overlay on Hover */}
                                <svg
                                    viewBox="0 0 60 60"
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-0 right-0 w-12 h-12 text-red-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    <path
                                        d="M 60 0 L 12 8 M 60 0 L 22 36 M 60 0 L 48 48 M 36 4 Q 34 18 42 22 Q 44 34 54 32"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.1"
                                    />
                                </svg>
                                <div>
                                    {/* Top Telemetry Row */}
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-red-600/15">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-red-600 group-hover:scale-125 group-hover:animate-ping transition-transform" />
                                            <span className="text-[10px] font-mono font-bold tracking-widest text-red-600 uppercase">
                                                {String(index + 1).padStart(2, '0')} // {skill.category}
                                            </span>
                                        </div>
                                        <span
                                            className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded border transition-transform duration-200 group-hover:scale-105 ${
                                                darkMode
                                                    ? 'bg-neutral-800/90 border-neutral-700 text-neutral-300'
                                                    : 'bg-neutral-100 border-neutral-200 text-neutral-600'
                                            }`}
                                        >
                                            {skill.level}
                                        </span>
                                    </div>

                                    {/* Skill Group Title & Description */}
                                    <h3
                                        className={`font-black text-base tracking-tight uppercase mb-2 ${
                                            darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}
                                    >
                                        {skill.name}
                                    </h3>
                                    <p
                                        className={`text-xs leading-relaxed mb-5 ${
                                            darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}
                                    >
                                        {skill.description}
                                    </p>
                                </div>

                                {/* Always-Visible Tech Chips */}
                                {skill.highlights && skill.highlights.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-2">
                                        {skill.highlights.map((tag) => (
                                            <span
                                                key={tag}
                                                className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border transition-all duration-200 group-hover:-translate-y-0.5 ${
                                                    darkMode
                                                        ? 'bg-neutral-950/80 border-neutral-800 text-red-300 group-hover:border-red-600/40'
                                                        : 'bg-red-50/70 border-red-200/80 text-red-700 group-hover:border-red-300'
                                                }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </TiltCard>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}
