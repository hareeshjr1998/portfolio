import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import AnimatedText from '../../components/animations/AnimatedText';
import ParallaxLayer from '../../components/animations/ParallaxLayer';
import AnimatedTerminal from '../../components/common/AnimatedTerminal';
import { ANIMATION_EASE, SPRING_SNAPPY } from '../../animations/animationConfig';
import {
    fadeDown,
    fadeUp,
    floatingAnimation,
    staggerContainer,
    staggerItem,
} from '../../animations/animationVariants';
import { webStrandDraw } from '../../animations/spiderManAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const Hero3DCanvas = lazy(() => import('../../components/layout/Hero3DCanvas'));

function HeroCanvasFallback() {
    return (
        <div
            aria-hidden="true"
            className="w-full max-w-[540px] h-[250px] sm:h-[340px] lg:h-[360px] xl:h-[400px] mx-auto flex items-center justify-center"
        >
            <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border border-red-600/30 bg-red-600/10 blur-xl animate-pulse" />
        </div>
    );
}

export default function HeroSection({ profile, darkMode }) {
    const reducedMotion = useReducedMotion();

    return (
        <section
            id="hero"
            className="relative scroll-mt-20 min-h-[calc(100vh-4rem)] pt-24 pb-12 lg:pt-24 lg:pb-12 px-4 sm:px-6 max-w-7xl mx-auto flex items-center overflow-hidden"
        >
            {/* Subtle Spider-Man Web Corner Silk Accent */}
            <svg
                viewBox="0 0 180 180"
                aria-hidden="true"
                className={`pointer-events-none absolute top-16 left-0 w-32 h-32 sm:w-44 sm:h-44 -z-10 ${
                    darkMode ? 'text-red-500/20' : 'text-red-600/15'
                }`}
            >
                <g fill="none" stroke="currentColor" strokeWidth="1.1">
                    <motion.line
                        x1="0"
                        y1="0"
                        x2="170"
                        y2="25"
                        variants={reducedMotion ? undefined : webStrandDraw}
                        initial={reducedMotion ? false : 'hidden'}
                        animate="visible"
                    />
                    <motion.line
                        x1="0"
                        y1="0"
                        x2="140"
                        y2="96"
                        variants={reducedMotion ? undefined : webStrandDraw}
                        initial={reducedMotion ? false : 'hidden'}
                        animate="visible"
                    />
                    <motion.line
                        x1="0"
                        y1="0"
                        x2="70"
                        y2="160"
                        variants={reducedMotion ? undefined : webStrandDraw}
                        initial={reducedMotion ? false : 'hidden'}
                        animate="visible"
                    />
                    <path d="M 55 8 Q 40 42 22 52 M 108 16 Q 78 72 44 102" />
                </g>
            </svg>

            {/* Floating ambient background accent */}
            {!reducedMotion && (
                <motion.div
                    aria-hidden="true"
                    variants={floatingAnimation}
                    animate="animate"
                    className="pointer-events-none absolute -top-12 right-1/4 w-64 h-64 rounded-full bg-red-600/10 blur-3xl -z-10"
                />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 w-full items-center">
                {/* Left Column: Title, Subtitle, CTA */}
                <motion.div
                    variants={reducedMotion ? undefined : staggerContainer}
                    initial={reducedMotion ? false : 'hidden'}
                    animate="visible"
                    className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left"
                >
                    <motion.p
                        variants={reducedMotion ? undefined : fadeDown}
                        className="text-[11px] sm:text-xs font-black tracking-widest text-red-600 uppercase"
                    >
                        {profile.tagline}
                    </motion.p>

                    <AnimatedText
                        text={profile.name}
                        as="h1"
                        className={`text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight leading-none uppercase hero-title-shadow ${
                            darkMode ? 'text-white' : 'text-neutral-950'
                        }`}
                    />

                    <motion.p
                        variants={reducedMotion ? undefined : fadeUp}
                        className={`text-sm sm:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1 ${
                            darkMode ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                    >
                        {profile.bioParagraph1}
                    </motion.p>

                    <motion.div
                        variants={reducedMotion ? undefined : staggerItem}
                        className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-3"
                    >
                        <motion.a
                            href="#projects"
                            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                            transition={SPRING_SNAPPY}
                            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 bg-red-600 text-white font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-red-600/30 hover:bg-red-700 transition-colors"
                        >
                            <span>Explore Projects</span>
                            <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </motion.a>

                        <motion.a
                            href={profile.resumeLink}
                            download
                            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                            transition={SPRING_SNAPPY}
                            className={`w-full sm:w-auto text-center px-6 sm:px-7 py-3.5 font-bold text-xs tracking-wider uppercase rounded transition-colors ${
                                darkMode
                                    ? 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
                                    : 'bg-neutral-900 text-white hover:bg-black'
                            }`}
                        >
                            Download Resume
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Right Column: 3D Reactor + Terminal with subtle scroll parallax */}
                <motion.div
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: ANIMATION_EASE }}
                    className="lg:col-span-6 w-full"
                >
                    <ParallaxLayer offset={18} className="flex flex-col items-center justify-center space-y-3 w-full">
                        <Suspense fallback={<HeroCanvasFallback />}>
                            <Hero3DCanvas darkMode={darkMode} />
                        </Suspense>
                        <AnimatedTerminal darkMode={darkMode} />
                    </ParallaxLayer>
                </motion.div>
            </div>
        </section>
    );
}
