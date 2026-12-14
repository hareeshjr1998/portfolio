import { motion } from 'framer-motion';
import ParallaxLayer from '../../components/animations/ParallaxLayer';
import ScrollReveal from '../../components/animations/ScrollReveal';
import { ANIMATION_EASE, SPRING_SNAPPY, VIEWPORT_LIST, VIEWPORT_ONCE } from '../../animations/animationConfig';
import { staggerContainer, staggerItem } from '../../animations/animationVariants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AboutSection({ profile, profilePic, darkMode, onNavigateToRoadmap }) {
    const reducedMotion = useReducedMotion();

    const cardSurface = darkMode
        ? 'bg-neutral-900/80 border-neutral-800'
        : 'bg-white/90 border-neutral-200 shadow-sm';

    return (
        <section
            id="about"
            className={`scroll-mt-20 py-14 sm:py-20 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-b ${
                darkMode ? 'border-neutral-800' : 'border-neutral-200'
            } backdrop-blur-[2px]`}
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                    <ScrollReveal variant="fadeRight">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span className="h-[2px] w-6 bg-red-600" />
                                <span className="text-xs font-black tracking-widest text-red-600 uppercase">
                                    {profile.aboutSubheading}
                                </span>
                            </div>
                            <span
                                className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${
                                    darkMode
                                        ? 'bg-neutral-900 border-neutral-800 text-neutral-300'
                                        : 'bg-white border-neutral-200 text-neutral-700'
                                }`}
                            >
                                {profile.location}
                            </span>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal variant="fadeUp" delay={0.05}>
                        <h2
                            className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${
                                darkMode ? 'text-white' : 'text-neutral-900'
                            }`}
                        >
                            {profile.name}
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal variant="fadeUp" delay={0.1}>
                        <div className="space-y-3">
                            <p
                                className={`leading-relaxed text-sm sm:text-base ${
                                    darkMode ? 'text-neutral-300' : 'text-neutral-700'
                                }`}
                            >
                                {profile.bioParagraph1}
                            </p>
                            <p
                                className={`leading-relaxed text-sm ${
                                    darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                }`}
                            >
                                {profile.bioParagraph2}
                            </p>
                            <p
                                className={`leading-relaxed text-sm ${
                                    darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                }`}
                            >
                                {profile.bioParagraph3}
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Technical Telemetry Metrics */}
                    <motion.div
                        variants={reducedMotion ? undefined : staggerContainer}
                        initial={reducedMotion ? false : 'hidden'}
                        whileInView={reducedMotion ? undefined : 'visible'}
                        viewport={VIEWPORT_LIST}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
                    >
                        {profile.stats.map((stat) => (
                            <motion.div
                                key={stat.label}
                                variants={reducedMotion ? undefined : staggerItem}
                                whileHover={reducedMotion ? undefined : { y: -3 }}
                                className={`p-3.5 rounded-xl border transition-colors ${cardSurface}`}
                            >
                                <span className="text-lg sm:text-xl font-black font-mono text-red-600 block">
                                    {stat.value}
                                </span>
                                <span
                                    className={`text-[10px] font-bold uppercase tracking-wider ${
                                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}
                                >
                                    {stat.label}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Core Engineering Architecture Grid */}
                    <motion.div
                        variants={reducedMotion ? undefined : staggerContainer}
                        initial={reducedMotion ? false : 'hidden'}
                        whileInView={reducedMotion ? undefined : 'visible'}
                        viewport={VIEWPORT_LIST}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                    >
                        {profile.architectureFocus.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={reducedMotion ? undefined : staggerItem}
                                whileHover={reducedMotion ? undefined : { y: -3 }}
                                className={`p-4 rounded-xl border transition-colors ${
                                    darkMode
                                        ? 'bg-neutral-900/60 border-neutral-800 hover:border-red-600/40'
                                        : 'bg-white/80 border-neutral-200 hover:border-red-300 shadow-sm'
                                }`}
                            >
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                    <h3
                                        className={`text-xs font-black uppercase tracking-wider ${
                                            darkMode ? 'text-white' : 'text-neutral-900'
                                        }`}
                                    >
                                        {item.title}
                                    </h3>
                                </div>
                                <p
                                    className={`text-xs leading-relaxed ${
                                        darkMode ? 'text-neutral-400' : 'text-neutral-600'
                                    }`}
                                >
                                    {item.detail}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {onNavigateToRoadmap && (
                        <div className="pt-2">
                            <motion.button
                                type="button"
                                onClick={onNavigateToRoadmap}
                                whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                                transition={SPRING_SNAPPY}
                                className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-red-600/30 transition-colors cursor-pointer"
                            >
                                Explore Developer Roadmap ↓
                            </motion.button>
                        </div>
                    )}
                </div>

                {/* Clean Normal Portrait Image */}
                <div className="lg:col-span-5 flex justify-center">
                    <ParallaxLayer offset={20}>
                        <motion.div
                            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                            whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{ duration: 0.65, ease: ANIMATION_EASE }}
                            className="w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border-2 border-red-500 p-2 flex items-center justify-center"
                        >
                            <div
                                className={`w-full h-full rounded-full overflow-hidden border ${
                                    darkMode ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white'
                                }`}
                            >
                                <img
                                    src={profilePic}
                                    alt={profile.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover object-[center_12%]"
                                />
                            </div>
                        </motion.div>
                    </ParallaxLayer>
                </div>
            </div>
        </section>
    );
}
