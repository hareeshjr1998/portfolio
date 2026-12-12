import { AnimatePresence, motion } from 'framer-motion';
import { ANIMATION_EASE } from '../../animations/animationConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Renders animated SVG web shots from Spider-Man toward interactive targets or section transitions.
 */
export default function WebShootAnimation({ shots = [], darkMode }) {
    const reducedMotion = useReducedMotion();

    if (reducedMotion || shots.length === 0) {
        return null;
    }

    const strandStroke = darkMode ? '#f8fafc' : '#dc2626';

    return (
        <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-30 overflow-visible"
        >
            <AnimatePresence>
                {shots.map((shot) => {
                    const midX = (shot.fromX + shot.toX) / 2;
                    const midY = (shot.fromY + shot.toY) / 2 - 22;
                    const d = `M ${shot.fromX} ${shot.fromY} Q ${midX} ${midY} ${shot.toX} ${shot.toY}`;

                    return (
                        <motion.g
                            key={shot.id}
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.35 } }}
                        >
                            {/* Outer red glow strand */}
                            <motion.path
                                d={d}
                                fill="none"
                                stroke="#dc2626"
                                strokeWidth="4"
                                strokeLinecap="round"
                                opacity="0.45"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.26, ease: ANIMATION_EASE }}
                            />
                            {/* Core silk strand */}
                            <motion.path
                                d={d}
                                fill="none"
                                stroke={strandStroke}
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.24, ease: ANIMATION_EASE }}
                            />
                            {/* Web splat burst at impact coordinate */}
                            <motion.g
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 0.9 }}
                                transition={{ delay: 0.18, duration: 0.22, ease: ANIMATION_EASE }}
                                style={{ transformOrigin: `${shot.toX}px ${shot.toY}px` }}
                            >
                                <circle
                                    cx={shot.toX}
                                    cy={shot.toY}
                                    r="14"
                                    fill="none"
                                    stroke={strandStroke}
                                    strokeWidth="1.4"
                                    strokeDasharray="3 3"
                                />
                                <circle
                                    cx={shot.toX}
                                    cy={shot.toY}
                                    r="6"
                                    fill="none"
                                    stroke="#dc2626"
                                    strokeWidth="1.5"
                                />
                                <line
                                    x1={shot.toX - 18}
                                    y1={shot.toY - 12}
                                    x2={shot.toX + 18}
                                    y2={shot.toY + 12}
                                    stroke={strandStroke}
                                    strokeWidth="1"
                                />
                                <line
                                    x1={shot.toX - 16}
                                    y1={shot.toY + 14}
                                    x2={shot.toX + 16}
                                    y2={shot.toY - 14}
                                    stroke={strandStroke}
                                    strokeWidth="1"
                                />
                            </motion.g>
                        </motion.g>
                    );
                })}
            </AnimatePresence>
        </svg>
    );
}
