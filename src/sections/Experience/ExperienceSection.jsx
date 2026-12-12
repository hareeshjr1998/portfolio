import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionHeading from '../../components/common/SectionHeading';
import ScrollReveal from '../../components/animations/ScrollReveal';
import { VIEWPORT_LIST } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function ExperienceSection({ experience, darkMode }) {
    const timelineRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 80%', 'end 60%'],
    });
    const lineScaleY = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        restDelta: 0.001,
    });

    const cardSurface = darkMode
        ? 'bg-neutral-900/80 border-neutral-800'
        : 'bg-white/90 border-neutral-200 shadow-sm';

    return (
        <section
            id="experience"
            className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t ${
                darkMode ? 'border-neutral-800' : 'border-neutral-200'
            } backdrop-blur-[2px]`}
        >
            <SectionHeading
                eyebrow="Mission Log"
                title="Experience."
                darkMode={darkMode}
                className="text-center mb-10 sm:mb-16"
            />

            <div ref={timelineRef} className="relative pl-6 sm:pl-10 space-y-6 sm:space-y-8">
                {/* Base vertical timeline track */}
                <div
                    aria-hidden="true"
                    className={`absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] rounded-full ${
                        darkMode ? 'bg-neutral-800' : 'bg-neutral-200'
                    }`}
                />

                {/* Scroll-driven active timeline progression */}
                <motion.div
                    aria-hidden="true"
                    style={reducedMotion ? undefined : { scaleY: lineScaleY }}
                    className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-red-600 via-red-500 to-amber-500 origin-top"
                />

                {experience.map((exp) => (
                    <ScrollReveal
                        key={`${exp.company}-${exp.period}`}
                        variant="fadeUp"
                        className="relative"
                    >
                        {/* Web-connected Timeline Anchor Node */}
                        <span
                            aria-hidden="true"
                            className={`absolute -left-[25px] sm:-left-[37px] top-6 w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center shadow-[0_0_12px_rgba(220,38,38,0.65)] ${
                                darkMode ? 'bg-[#0a0a0c]' : 'bg-[#f8f6f2]'
                            }`}
                        >
                            <span className="w-2 h-2 rounded-full bg-red-600" />
                        </span>

                        <div className={`p-5 sm:p-6 md:p-8 rounded-2xl border backdrop-blur-md ${cardSurface}`}>
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-5 sm:pb-6 mb-5 sm:mb-6 border-b border-red-600/20">
                                <div>
                                    <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                        {exp.company} • {exp.location}
                                    </span>
                                    <h3
                                        className={`text-xl sm:text-2xl font-black uppercase tracking-tight mt-1 ${
                                            darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}
                                    >
                                        {exp.role}
                                    </h3>
                                </div>
                                <span
                                    className={`self-start md:self-center text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${
                                        darkMode
                                            ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                            : 'bg-red-50 border-red-200 text-red-600'
                                    }`}
                                >
                                    {exp.period}
                                </span>
                            </div>

                            <motion.ul
                                variants={reducedMotion ? undefined : staggerContainer}
                                initial={reducedMotion ? false : 'hidden'}
                                whileInView={reducedMotion ? undefined : 'visible'}
                                viewport={VIEWPORT_LIST}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                            >
                                {exp.highlights.map((item, idx) => (
                                    <motion.li
                                        key={idx}
                                        variants={reducedMotion ? undefined : staggerItem}
                                        className={`flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                                            darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                        }`}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
                                        <span>{item}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
