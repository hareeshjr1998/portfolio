import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ANIMATION_EASE } from '../../animations/animationConfig';

/**
 * Brief initial page entrance reveal overlay, skipped immediately under reduced motion.
 */
export default function PageLoader({ darkMode, name = 'HAREESH' }) {
    const reducedMotion = useReducedMotion();
    const [loading, setLoading] = useState(() => !reducedMotion);

    useEffect(() => {
        if (reducedMotion) return undefined;
        const timer = setTimeout(() => setLoading(false), 550);
        return () => clearTimeout(timer);
    }, [reducedMotion]);

    if (reducedMotion) {
        return null;
    }

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.4, ease: ANIMATION_EASE } }}
                    className={`fixed inset-0 z-[80] flex flex-col items-center justify-center pointer-events-none ${
                        darkMode ? 'bg-[#0a0a0c] text-white' : 'bg-[#f8f6f2] text-neutral-950'
                    }`}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: ANIMATION_EASE }}
                        className="text-center space-y-3"
                    >
                        <span className="text-2xl sm:text-3xl font-black tracking-[0.25em] uppercase hero-title-shadow">
                            {name}
                        </span>
                        <div className="w-32 h-0.5 mx-auto bg-neutral-300/30 overflow-hidden rounded-full">
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.48, ease: ANIMATION_EASE }}
                                className="h-full bg-red-600 origin-left"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
