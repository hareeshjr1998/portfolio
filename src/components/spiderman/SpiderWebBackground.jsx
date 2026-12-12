import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const WEB_PARTICLES = [
    { id: 'wp-1', top: '12%', left: '16%', delay: '0s', size: 'w-1.5 h-1.5' },
    { id: 'wp-2', top: '24%', right: '14%', delay: '1.1s', size: 'w-2 h-2' },
    { id: 'wp-3', top: '52%', left: '8%', delay: '2.0s', size: 'w-1.5 h-1.5' },
    { id: 'wp-4', top: '68%', right: '22%', delay: '0.6s', size: 'w-1.5 h-1.5' },
    { id: 'wp-5', bottom: '18%', left: '34%', delay: '1.8s', size: 'w-2 h-2' },
    { id: 'wp-6', top: '38%', left: '54%', delay: '2.6s', size: 'w-1 h-1' },
    { id: 'wp-7', bottom: '10%', right: '10%', delay: '1.4s', size: 'w-1.5 h-1.5' },
];

function CornerWebSvg({ className = '', flipX = false, flipY = false }) {
    const scaleX = flipX ? -1 : 1;
    const scaleY = flipY ? -1 : 1;

    return (
        <svg
            viewBox="0 0 220 220"
            className={className}
            style={{ transform: `scale(${scaleX}, ${scaleY})` }}
            aria-hidden="true"
        >
            <g fill="none" stroke="currentColor" strokeLinecap="round">
                {/* Radial web spokes */}
                <line x1="0" y1="0" x2="210" y2="22" strokeWidth="1.2" />
                <line x1="0" y1="0" x2="195" y2="78" strokeWidth="1.1" />
                <line x1="0" y1="0" x2="160" y2="148" strokeWidth="1.1" />
                <line x1="0" y1="0" x2="96" y2="194" strokeWidth="1.1" />
                <line x1="0" y1="0" x2="26" y2="210" strokeWidth="1.2" />

                {/* Concentric scalloped web arcs */}
                <path d="M 48 6 Q 38 26 42 36 Q 26 40 6 48" strokeWidth="1" />
                <path
                    d="M 96 11 Q 78 46 84 68 Q 52 76 11 96"
                    strokeWidth="0.95"
                />
                <path
                    d="M 148 16 Q 118 68 128 102 Q 78 116 16 148"
                    strokeWidth="0.9"
                />
                <path
                    d="M 196 22 Q 154 90 166 136 Q 102 154 22 196"
                    strokeWidth="0.85"
                />
            </g>
        </svg>
    );
}

export default function SpiderWebBackground({ darkMode }) {
    const containerRef = useRef(null);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });
    const strandShift = useTransform(scrollYProgress, [0, 1], [-18, 18]);

    const strokeColor = darkMode ? 'text-white/15' : 'text-neutral-900/12';
    const accentColor = darkMode ? 'text-red-500/25' : 'text-red-600/20';

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl z-0"
        >
            {/* Large central architectural spider-web watermark */}
            <motion.svg
                viewBox="0 0 800 600"
                style={reducedMotion ? undefined : { y: strandShift }}
                className={`absolute inset-0 w-full h-full ${strokeColor}`}
                preserveAspectRatio="xMidYMid slice"
            >
                <g fill="none" stroke="currentColor" strokeWidth="1">
                    {/* Spokes radiating from right-center anchor */}
                    <line x1="600" y1="120" x2="0" y2="20" />
                    <line x1="600" y1="120" x2="0" y2="240" />
                    <line x1="600" y1="120" x2="60" y2="600" />
                    <line x1="600" y1="120" x2="360" y2="600" />
                    <line x1="600" y1="120" x2="640" y2="600" />
                    <line x1="600" y1="120" x2="800" y2="420" />
                    <line x1="600" y1="120" x2="800" y2="0" />
                    <line x1="600" y1="120" x2="280" y2="0" />

                    {/* Large concentric rings */}
                    <circle cx="600" cy="120" r="110" strokeDasharray="6 6" />
                    <circle cx="600" cy="120" r="220" strokeDasharray="8 6" />
                    <circle cx="600" cy="120" r="340" strokeDasharray="5 7" />
                    <circle cx="600" cy="120" r="470" strokeDasharray="4 8" />
                </g>
            </motion.svg>

            {/* 4 Corner Anchored Spider Webs */}
            <CornerWebSvg
                className={`absolute top-0 left-0 w-36 h-36 sm:w-48 sm:h-48 ${accentColor} ${
                    reducedMotion ? '' : 'web-glow-animate'
                }`}
            />
            <CornerWebSvg
                flipX
                className={`absolute top-0 right-0 w-44 h-44 sm:w-56 sm:h-56 ${accentColor} ${
                    reducedMotion ? '' : 'web-glow-animate'
                }`}
            />
            <CornerWebSvg
                flipY
                className={`absolute bottom-0 left-0 w-32 h-32 sm:w-44 sm:h-44 ${strokeColor}`}
            />
            <CornerWebSvg
                flipX
                flipY
                className={`absolute bottom-0 right-0 w-36 h-36 sm:w-48 sm:h-48 ${strokeColor}`}
            />

            {/* Cross-panel tensile anchor web strand */}
            <svg
                viewBox="0 0 1200 120"
                className={`absolute top-6 left-0 w-full h-24 ${accentColor}`}
                preserveAspectRatio="none"
            >
                <path
                    d="M 0 12 Q 520 84 1200 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                />
            </svg>

            {/* Subtle glowing web particles */}
            {!reducedMotion &&
                WEB_PARTICLES.map((particle) => (
                    <span
                        key={particle.id}
                        style={{
                            top: particle.top,
                            bottom: particle.bottom,
                            left: particle.left,
                            right: particle.right,
                            animationDelay: particle.delay,
                        }}
                        className={`web-particle absolute ${particle.size} rounded-full ${
                            darkMode
                                ? 'bg-red-500/50 shadow-[0_0_10px_rgba(220,38,38,0.65)]'
                                : 'bg-red-600/35 shadow-[0_0_8px_rgba(220,38,38,0.35)]'
                        }`}
                    />
                ))}
        </div>
    );
}
