import { motion } from 'framer-motion';
import { speechBubbleVariant } from '../../animations/spiderManAnimations';
import { VIEWPORT_ONCE } from '../../animations/animationConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const DEFAULT_SPEECH =
    "Hey! I'm a Backend Developer. From building my first Node.js API to creating scalable backend systems and AI-powered applications, my journey never stops!";

export default function SpiderManSpeechBubble({
    message = DEFAULT_SPEECH,
    darkMode,
    className = '',
}) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.div
            variants={reducedMotion ? undefined : speechBubbleVariant}
            initial={reducedMotion ? false : 'hidden'}
            whileInView={reducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_ONCE}
            animate={
                reducedMotion
                    ? undefined
                    : {
                          y: [0, -4, 0],
                          transition: {
                              duration: 4.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                          },
                      }
            }
            className={`relative rounded-2xl border p-4 sm:p-5 backdrop-blur-md shadow-xl ${
                darkMode
                    ? 'bg-[#0e1018]/90 border-red-600/45 text-neutral-100 shadow-red-950/30'
                    : 'bg-white/95 border-red-300 text-neutral-900 shadow-red-900/10'
            } ${className}`}
        >
            {/* Comic accent tag */}
            <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-2 text-[10px] font-mono font-black uppercase tracking-widest text-red-500">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    SPIDEY // DEV LOG
                </span>
                <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        darkMode
                            ? 'bg-blue-950/50 border-blue-700/40 text-blue-300'
                            : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}
                >
                    LIVE
                </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed font-medium">
                &ldquo;{message}&rdquo;
            </p>

            {/* Speech bubble pointer tail */}
            <span
                aria-hidden="true"
                className={`hidden sm:block absolute -top-2 right-12 w-4 h-4 rotate-45 border-l border-t ${
                    darkMode
                        ? 'bg-[#0e1018] border-red-600/45'
                        : 'bg-white border-red-300'
                }`}
            />
        </motion.div>
    );
}
