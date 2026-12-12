import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../../components/common/SectionHeading';
import TiltCard from '../../components/animations/TiltCard';
import { ANIMATION_EASE, SPRING_SNAPPY, VIEWPORT_LIST } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function ProjectsSection({ projects, darkMode }) {
    const [selectedProjectId, setSelectedProjectId] = useState(null);
    const reducedMotion = useReducedMotion();

    return (
        <section
            id="projects"
            className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${
                darkMode ? 'border-neutral-800' : 'border-neutral-200'
            } backdrop-blur-[2px]`}
        >
            <SectionHeading
                eyebrow="Portfolio"
                title="Featured Work"
                darkMode={darkMode}
                className="text-center mb-10 sm:mb-16"
            />

            <motion.div
                variants={reducedMotion ? undefined : staggerContainer}
                initial={reducedMotion ? false : 'hidden'}
                whileInView={reducedMotion ? undefined : 'visible'}
                viewport={VIEWPORT_LIST}
                className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8"
            >
                {projects.map((proj, index) => {
                    const isExpanded = selectedProjectId === proj.id;
                    return (
                        <motion.div
                            key={proj.id}
                            variants={reducedMotion ? undefined : staggerItem}
                            className="h-full"
                        >
                            <TiltCard
                                maxTilt={3.5}
                                scaleOnHover={1.015}
                                className={`spider-web-card group relative overflow-hidden h-full p-5 sm:p-6 md:p-8 rounded-2xl border transition-colors duration-300 flex flex-col justify-between ${
                                    darkMode
                                        ? 'bg-neutral-900/85 backdrop-blur-md border-neutral-800 hover:border-red-500/40 shadow-xl'
                                        : 'bg-white/95 backdrop-blur-md border-neutral-200 shadow-sm hover:shadow-lg hover:border-red-300'
                                }`}
                            >
                                {/* Subtle hover background sheen & web corner overlay */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 rounded-full bg-red-600/10 blur-2xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700 ease-out"
                                />
                                <svg
                                    viewBox="0 0 80 80"
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-0 right-0 w-16 h-16 text-red-600/25 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                >
                                    <path
                                        d="M 80 0 L 16 10 M 80 0 L 28 48 M 80 0 L 62 68 M 44 6 Q 42 22 54 28 Q 56 44 70 42"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                    />
                                </svg>

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between gap-2 mb-3">
                                        <span className="text-[10px] font-mono font-bold tracking-widest text-red-600 uppercase">
                                            {String(index + 1).padStart(2, '0')} // PRODUCTION SYSTEM
                                        </span>
                                        {proj.period && (
                                            <span
                                                className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border shrink-0 ${
                                                    darkMode
                                                        ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                                        : 'bg-red-50 border-red-200 text-red-600'
                                                }`}
                                            >
                                                {proj.period}
                                            </span>
                                        )}
                                    </div>

                                    <h3
                                        className={`text-xl sm:text-2xl font-black uppercase tracking-tight mb-3 transition-transform duration-300 group-hover:translate-x-1 ${
                                            darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}
                                    >
                                        {proj.title}
                                    </h3>

                                    <p
                                        className={`text-sm leading-relaxed mb-6 ${
                                            darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}
                                    >
                                        {proj.description}
                                    </p>
                                </div>

                                <div className="relative z-10 space-y-4">
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {proj.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className={`text-xs font-bold px-3 py-1 rounded-md border transition-colors ${
                                                    darkMode
                                                        ? 'bg-neutral-800 border-neutral-700 text-neutral-300 group-hover:border-red-600/30'
                                                        : 'bg-neutral-100 border-neutral-200 text-neutral-700 group-hover:border-red-200'
                                                }`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="pt-2 border-t border-red-600/10 flex items-center justify-between">
                                        <motion.button
                                            type="button"
                                            onClick={() =>
                                                setSelectedProjectId(isExpanded ? null : proj.id)
                                            }
                                            whileHover={reducedMotion ? undefined : { x: 2 }}
                                            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                                            transition={SPRING_SNAPPY}
                                            aria-expanded={isExpanded}
                                            className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-red-600 hover:text-red-500 cursor-pointer"
                                        >
                                            <span>{isExpanded ? 'Hide Architecture' : 'Stack Overview'}</span>
                                            <span
                                                aria-hidden="true"
                                                className={`inline-block transition-transform duration-200 ${
                                                    isExpanded ? 'rotate-90' : ''
                                                }`}
                                            >
                                                →
                                            </span>
                                        </motion.button>
                                    </div>

                                    <AnimatePresence initial={false}>
                                        {isExpanded && (
                                            <motion.div
                                                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                                                transition={{ duration: 0.25, ease: ANIMATION_EASE }}
                                                className="overflow-hidden"
                                            >
                                                <div
                                                    className={`mt-1 p-3 rounded-xl border text-xs font-mono ${
                                                        darkMode
                                                            ? 'bg-neutral-950/80 border-neutral-800 text-neutral-300'
                                                            : 'bg-neutral-50 border-neutral-200 text-neutral-700'
                                                    }`}
                                                >
                                                    <span className="text-red-600 font-bold block mb-1">
                                                        CORE STACK ({proj.tags.length})
                                                    </span>
                                                    {proj.tags.join(' • ')}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </TiltCard>
                        </motion.div>
                    );
                })}
            </motion.div>
        </section>
    );
}
