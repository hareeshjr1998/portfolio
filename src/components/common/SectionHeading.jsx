import { motion } from 'framer-motion';
import { ANIMATION_EASE, VIEWPORT_ONCE } from '../../animations/animationConfig';
import { fadeUp } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Shared animated section header with eyebrow, display heading, and accent bar.
 */
export default function SectionHeading({
    eyebrow,
    title,
    subtitle,
    darkMode,
    className = 'text-center mb-10 sm:mb-16',
}) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            variants={reducedMotion ? undefined : fadeUp}
            initial={reducedMotion ? false : 'hidden'}
            whileInView={reducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_ONCE}
            className={className}
        >
            {eyebrow && (
                <span className="text-xs font-black tracking-widest text-red-600 uppercase block mb-2">
                    {eyebrow}
                </span>
            )}
            <h2
                className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${
                    darkMode ? 'text-white' : 'text-neutral-900'
                }`}
            >
                {title}
            </h2>
            <motion.div
                initial={reducedMotion ? false : { scaleX: 0 }}
                whileInView={reducedMotion ? undefined : { scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.15, ease: ANIMATION_EASE }}
                className="w-12 h-1 bg-red-600 mx-auto mt-4 rounded-full origin-center"
            />
            {subtitle && (
                <p
                    className={`max-w-2xl mx-auto text-sm md:text-base leading-relaxed mt-5 sm:mt-6 ${
                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                    }`}
                >
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}
