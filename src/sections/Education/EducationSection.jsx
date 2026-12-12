import { motion } from 'framer-motion';
import SectionHeading from '../../components/common/SectionHeading';
import ScrollReveal from '../../components/animations/ScrollReveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function EducationSection({ education, darkMode }) {
    const reducedMotion = useReducedMotion();

    const cardSurface = darkMode
        ? 'bg-neutral-900/80 border-neutral-800'
        : 'bg-white/90 border-neutral-200 shadow-sm';

    return (
        <section
            id="education"
            className={`scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t ${
                darkMode ? 'border-neutral-800' : 'border-neutral-200'
            } backdrop-blur-[2px]`}
        >
            <SectionHeading
                eyebrow="Academic Foundation"
                title="Education."
                darkMode={darkMode}
                className="text-center mb-8 sm:mb-12"
            />

            <div className="max-w-3xl mx-auto space-y-4">
                {education.map((edu) => (
                    <ScrollReveal key={edu.degree} variant="scaleIn">
                        <motion.div
                            whileHover={reducedMotion ? undefined : { y: -3 }}
                            className={`p-5 sm:p-6 md:p-8 rounded-2xl border backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-colors ${cardSurface}`}
                        >
                            <div>
                                <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                    {edu.institution}
                                </span>
                                <h3
                                    className={`text-lg sm:text-xl font-black uppercase tracking-tight mt-1 ${
                                        darkMode ? 'text-white' : 'text-neutral-900'
                                    }`}
                                >
                                    {edu.degree}
                                </h3>
                                {edu.location && (
                                    <p
                                        className={`text-xs mt-1 ${
                                            darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                        }`}
                                    >
                                        {edu.location}
                                    </p>
                                )}
                            </div>
                            <span
                                className={`self-start sm:self-center text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${
                                    darkMode
                                        ? 'bg-neutral-800 border-neutral-700 text-red-400'
                                        : 'bg-red-50 border-red-200 text-red-600'
                                }`}
                            >
                                {edu.period}
                            </span>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
