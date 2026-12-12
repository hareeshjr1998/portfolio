import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ANIMATION_EASE } from '../../animations/animationConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function RoadmapPath({ geometry, activeIndex }) {
    const reducedMotion = useReducedMotion();

    const activePath = useMemo(
        () => geometry.buildSegmentPath(0, Math.max(0, activeIndex)),
        [geometry, activeIndex]
    );

    if (!geometry.fullPath) return null;

    return (
        <svg
            width={geometry.totalWidth}
            height={geometry.height}
            viewBox={`0 0 ${geometry.totalWidth} ${geometry.height}`}
            className="block pointer-events-none select-none"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="roadmap-active-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="55%" stopColor="#dc2626" />
                    <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
            </defs>

            {/* Outer ambient track glow */}
            <path
                d={geometry.fullPath}
                fill="none"
                stroke="rgba(220, 38, 38, 0.14)"
                strokeWidth="18"
                strokeLinecap="round"
            />

            {/* Base dark rail */}
            <path
                d={geometry.fullPath}
                fill="none"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="5"
                strokeLinecap="round"
            />

            {/* Animated dashed energy flow */}
            <path
                d={geometry.fullPath}
                fill="none"
                stroke="rgba(248, 113, 113, 0.55)"
                strokeWidth="2.2"
                strokeDasharray="10 14"
                strokeLinecap="round"
                className={reducedMotion ? '' : 'roadmap-dash-flow'}
            />

            {/* Active progress illuminated path up to selected checkpoint */}
            {activePath && (
                <motion.path
                    d={activePath}
                    fill="none"
                    stroke="url(#roadmap-active-grad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reducedMotion ? false : { pathLength: 0.92 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, ease: ANIMATION_EASE }}
                />
            )}
        </svg>
    );
}
