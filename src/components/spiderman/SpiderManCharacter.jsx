import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { spiderPoseTransitions, spiderSwingEntrance } from '../../animations/spiderManAnimations';
import { VIEWPORT_ONCE } from '../../animations/animationConfig';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Rigged, articulated male Spider-Man character illustration in classic red-and-blue suit.
 * Supports hanging upside-down, swinging, landing, shooting, and mouse-tracking head/eyes.
 */
export default function SpiderManCharacter({
    pose = 'hanging',
    containerRef,
    onInteract,
    className = '',
}) {
    const reducedMotion = useReducedMotion();
    const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const trackMouse = !reducedMotion && hasFinePointer && isDesktop;

    const characterRef = useRef(null);
    const headRef = useRef(null);
    const leftEyeFocusRef = useRef(null);
    const rightEyeFocusRef = useRef(null);
    const shootArmRef = useRef(null);

    useEffect(() => {
        const headEl = headRef.current;
        const lFocus = leftEyeFocusRef.current;
        const rFocus = rightEyeFocusRef.current;

        if (!trackMouse) {
            if (headEl) headEl.setAttribute('transform', 'rotate(0 130 165)');
            if (lFocus) lFocus.setAttribute('transform', 'translate(0 0)');
            if (rFocus) rFocus.setAttribute('transform', 'translate(0 0)');
            return undefined;
        }

        const containerNode = containerRef?.current || null;
        const listenNode = containerNode || window;
        const state = { targetX: 0, targetY: 0, curX: 0, curY: 0, raf: 0 };

        const onPointerMove = (event) => {
            const anchor = characterRef.current;
            if (!anchor) return;
            const rect = anchor.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height * 0.52;
            state.targetX = clamp((event.clientX - cx) / 360, -1, 1);
            state.targetY = clamp((event.clientY - cy) / 280, -1, 1);
        };

        const onPointerLeave = () => {
            state.targetX = 0;
            state.targetY = 0;
        };

        listenNode.addEventListener('pointermove', onPointerMove, { passive: true });
        if (containerNode) {
            containerNode.addEventListener('pointerleave', onPointerLeave);
        }

        const tick = () => {
            state.curX += (state.targetX - state.curX) * 0.12;
            state.curY += (state.targetY - state.curY) * 0.12;

            // Invert direction gently when hanging upside down so gaze feels natural
            const dir = pose === 'hanging' ? -1 : 1;
            const headDeg = clamp(state.curX * 8 * dir, -8, 8);
            const eyeX = clamp(state.curX * 3.4 * dir, -3.4, 3.4);
            const eyeY = clamp(state.curY * 2.2 * dir, -2.2, 2.2);

            if (headEl) {
                headEl.setAttribute('transform', `rotate(${headDeg.toFixed(2)} 130 165)`);
            }
            if (lFocus) {
                lFocus.setAttribute('transform', `translate(${eyeX.toFixed(2)} ${eyeY.toFixed(2)})`);
            }
            if (rFocus) {
                rFocus.setAttribute('transform', `translate(${eyeX.toFixed(2)} ${eyeY.toFixed(2)})`);
            }

            state.raf = requestAnimationFrame(tick);
        };

        state.raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(state.raf);
            listenNode.removeEventListener('pointermove', onPointerMove);
            if (containerNode) {
                containerNode.removeEventListener('pointerleave', onPointerLeave);
            }
        };
    }, [trackMouse, containerRef, pose]);

    const isUpsideDown = pose === 'hanging';
    const activeTransition = spiderPoseTransitions[pose] || spiderPoseTransitions.hanging;

    return (
        <motion.div
            ref={characterRef}
            variants={reducedMotion ? undefined : spiderSwingEntrance}
            initial={reducedMotion ? false : 'hidden'}
            whileInView={reducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_ONCE}
            animate={reducedMotion ? undefined : activeTransition}
            onClick={onInteract}
            role="button"
            tabIndex={0}
            aria-label="Interactive Spider-Man character. Click or tap to trigger web action."
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInteract?.(e);
                }
            }}
            className={`relative select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-2xl ${
                pose === 'hanging' && !reducedMotion ? 'spidey-pendulum' : ''
            } ${className}`}
        >
            <svg
                viewBox="0 0 260 270"
                className="w-48 h-52 sm:w-56 sm:h-60 md:w-64 md:h-68 drop-shadow-[0_18px_30px_rgba(220,38,38,0.32)] overflow-visible"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="spidey-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="55%" stopColor="#dc2626" />
                        <stop offset="100%" stopColor="#881313" />
                    </linearGradient>
                    <linearGradient id="spidey-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="55%" stopColor="#1d4ed8" />
                        <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                    <linearGradient id="spidey-web-silk" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.85" />
                    </linearGradient>
                </defs>

                {/* Anchor web silk strand */}
                <line
                    x1="130"
                    y1="-80"
                    x2="130"
                    y2={isUpsideDown ? '48' : '22'}
                    stroke="url(#spidey-web-silk)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                />

                {/* Rigged character body flips naturally when hanging upside down */}
                <g
                    transform={
                        isUpsideDown
                            ? 'translate(0 235) scale(1 -1)'
                            : pose === 'landing'
                              ? 'translate(0 20) scale(1.02)'
                              : 'translate(0 6)'
                    }
                >
                    {/* Back legs (royal blue suit + red boots) */}
                    <g>
                        {/* Left leg */}
                        <path
                            d="M 106 146 Q 82 162 72 195 Q 84 202 98 188 L 116 158 Z"
                            fill="url(#spidey-blue)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        <path
                            d="M 72 195 Q 68 214 78 220 Q 92 214 96 196 Z"
                            fill="url(#spidey-red)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        {/* Right leg */}
                        <path
                            d="M 154 146 Q 178 162 188 195 Q 176 202 162 188 L 144 158 Z"
                            fill="url(#spidey-blue)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        <path
                            d="M 188 195 Q 192 214 182 220 Q 168 214 164 196 Z"
                            fill="url(#spidey-red)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                    </g>

                    {/* Muscular Athletic Male Torso (Classic Red & Blue Panels) */}
                    <path
                        d="M 96 92 Q 130 82 164 92 L 154 150 Q 130 158 106 150 Z"
                        fill="url(#spidey-blue)"
                        stroke="#0a0a0c"
                        strokeWidth="2.2"
                    />
                    {/* Red Chest & Belt Panel */}
                    <path
                        d="M 102 91 Q 130 84 158 91 L 146 132 L 138 148 L 122 148 L 114 132 Z"
                        fill="url(#spidey-red)"
                        stroke="#0a0a0c"
                        strokeWidth="1.8"
                    />
                    {/* Red Waist Belt */}
                    <path
                        d="M 107 142 Q 130 149 153 142 L 151 151 Q 130 157 109 151 Z"
                        fill="url(#spidey-red)"
                        stroke="#0a0a0c"
                        strokeWidth="1.6"
                    />

                    {/* Suit Web Lines on Chest */}
                    <g stroke="#111827" strokeWidth="0.9" opacity="0.55" fill="none">
                        <line x1="130" y1="90" x2="130" y2="146" />
                        <line x1="114" y1="93" x2="122" y2="144" />
                        <line x1="146" y1="93" x2="138" y2="144" />
                        <path d="M 108 106 Q 130 112 152 106" />
                        <path d="M 113 122 Q 130 127 147 122" />
                    </g>

                    {/* Iconic Black Chest Spider Emblem */}
                    <g fill="#09090b">
                        <ellipse cx="130" cy="117" rx="4.2" ry="6.2" />
                        <circle cx="130" cy="109" r="2.7" />
                        <path
                            d="M 127 112 L 118 104 L 115 110 M 126 115 L 116 115 L 114 121 M 127 119 L 118 126 L 117 132 M 133 112 L 142 104 L 145 110 M 134 115 L 144 115 L 146 121 M 133 119 L 142 126 L 143 132"
                            fill="none"
                            stroke="#09090b"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>

                    {/* Left Arm (Balanced / Holding Web) */}
                    <g>
                        <path
                            d="M 98 94 Q 76 108 72 134 Q 82 140 92 126 L 106 106 Z"
                            fill="url(#spidey-blue)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        <path
                            d="M 72 134 Q 68 152 78 158 Q 88 154 91 134 Z"
                            fill="url(#spidey-red)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                    </g>

                    {/* Right Arm (Dynamic Web-Shooting Arm *THWIP!*) */}
                    <g
                        ref={shootArmRef}
                        transform={
                            pose === 'shooting'
                                ? 'rotate(-28 162 98) translate(6 -4)'
                                : pose === 'swinging'
                                  ? 'rotate(-50 162 98)'
                                  : 'rotate(0 162 98)'
                        }
                    >
                        <path
                            d="M 162 94 Q 188 102 200 124 Q 190 132 178 122 L 154 106 Z"
                            fill="url(#spidey-blue)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        <path
                            d="M 196 120 Q 214 132 218 144 Q 204 150 192 132 Z"
                            fill="url(#spidey-red)"
                            stroke="#0a0a0c"
                            strokeWidth="2"
                        />
                        {/* Web shooter hand gesture */}
                        <circle cx="217" cy="143" r="4" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
                    </g>

                    {/* Rigged Mask Head with Mouse-Tracking Lenses */}
                    <g ref={headRef}>
                        {/* Head silhouette */}
                        <path
                            d="M 103 64 Q 103 34 130 34 Q 157 34 157 64 Q 157 88 130 94 Q 103 88 103 64 Z"
                            fill="url(#spidey-red)"
                            stroke="#0a0a0c"
                            strokeWidth="2.3"
                        />

                        {/* Mask web grid */}
                        <g stroke="#111827" strokeWidth="0.95" opacity="0.58" fill="none">
                            <line x1="130" y1="35" x2="130" y2="93" />
                            <line x1="130" y1="64" x2="106" y2="46" />
                            <line x1="130" y1="64" x2="154" y2="46" />
                            <line x1="130" y1="64" x2="104" y2="72" />
                            <line x1="130" y1="64" x2="156" y2="72" />
                            <line x1="130" y1="64" x2="114" y2="89" />
                            <line x1="130" y1="64" x2="146" y2="89" />
                            <circle cx="130" cy="64" r="11" />
                            <circle cx="130" cy="64" r="21" />
                        </g>

                        {/* Left Expressive Spider-Man Eye Lens */}
                        <g>
                            <path
                                d="M 109 56 Q 119 54 126 65 Q 116 74 108 66 Z"
                                fill="#09090b"
                            />
                            <path
                                d="M 111 58 Q 119 57 124 65 Q 116 71 110 65 Z"
                                fill="#f8fafc"
                            />
                            <g ref={leftEyeFocusRef}>
                                <circle cx="117" cy="63.5" r="2.2" fill="#cbd5e1" opacity="0.65" />
                                <circle cx="116.5" cy="62.5" r="0.9" fill="#ffffff" />
                            </g>
                        </g>

                        {/* Right Expressive Spider-Man Eye Lens */}
                        <g>
                            <path
                                d="M 151 56 Q 141 54 134 65 Q 144 74 152 66 Z"
                                fill="#09090b"
                            />
                            <path
                                d="M 149 58 Q 141 57 136 65 Q 144 71 150 65 Z"
                                fill="#f8fafc"
                            />
                            <g ref={rightEyeFocusRef}>
                                <circle cx="143" cy="63.5" r="2.2" fill="#cbd5e1" opacity="0.65" />
                                <circle cx="142.5" cy="62.5" r="0.9" fill="#ffffff" />
                            </g>
                        </g>
                    </g>
                </g>
            </svg>
        </motion.div>
    );
}
